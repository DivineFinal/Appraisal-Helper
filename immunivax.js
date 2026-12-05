const base_value = 160;
let immunivax_authenticity = "Genuine";
let indicator = "genuine";
let serial_authenticity = "Genuine";
let counterfeit_check_value = false;
let immunivax_value = base_value;

function onInput()
{
	checkIndicator()
	validateSerialNumber()
	counterfeitCheck()
	let damaged = document.getElementById("damaged").checked;
	// Genuine Check
	immunivax_authenticity = indicator == "genuine" && serial_authenticity == "Genuine" && !counterfeit_check_value && !damaged ? "Genuine" : immunivax_authenticity;
	// Expired Check
	immunivax_authenticity = indicator == "expired" && serial_authenticity == "Genuine" && !counterfeit_check_value && !damaged ? "Expired" : immunivax_authenticity;
	// Counterfeit Check
	immunivax_authenticity = indicator != "empty" && (serial_authenticity == "Counterfeit" || counterfeit_check_value) && !damaged ? "Counterfeit" : immunivax_authenticity;
	// Unusable Check
	immunivax_authenticity = (indicator == "empty" || serial_authenticity == "Recalled (Unusable)" || damaged) ? "Unusable" : immunivax_authenticity;
	switch (immunivax_authenticity)
	{
		case "Genuine":
			immunivax_value = base_value;
			break;
		case "Expired":
			immunivax_value = base_value/2;
			break;
		case "Counterfeit":
			immunivax_value = base_value/4;
			break;
		case "Unusable":
			immunivax_value = base_value/20;
			break;
	}
	document.getElementById("authenticity").innerHTML = immunivax_authenticity;
	document.getElementById("total").innerHTML = immunivax_value;
}

function checkIndicator()
{
	let indicator_values = ["genuine", "expired", "empty"]
	indicator_values.forEach((value) => {
		indicator = document.getElementById(value).checked ? value : indicator;
	})
}

function validateSerialNumber()
{
	let serial_number = parseInt(document.getElementById("serial_number").value);
	// Ensuring serial number is within the allowed range
	serial_authenticity = 1250000<=serial_number && serial_number<=4559999 ? "Genuine" : "Counterfeit";
	// Recall Check (only done in the case of an otherwise genuine serial number)
	if (serial_authenticity != "Counterfeit")
	{
		let recalled_batch = [250, 251, 301, 355, 385, 386, 421]
		let batch_number = parseInt(serial_number.toString().slice(0, 3));
		recalled_batch.forEach((batch) => {
			serial_authenticity = batch_number == batch ? "Recalled (Unusable)" : serial_authenticity;
		})
	}
	document.getElementById("serial_authenticity").innerHTML = serial_authenticity;
}


function counterfeitCheck()
{
	let counterfeit_categories = [
		"colors",
		"label"
	]
	counterfeit_check_value = false;
	counterfeit_categories.forEach((category) => {
		counterfeit_check_value = document.getElementById(category).checked ? true : counterfeit_check_value;
	})
}

function questionMark(type)
{
	switch (type)
	{
		case "serial_number":
			alert("Valid Serial Number Range: 1250000-4559999. Any number outside of this range is considered counterfeit.\nThe first 3 digits are the batch number. Recalled Batch Numbers: 250, 251, 301, 355, 385, 386, 421. If the batch number is any of the following, the injector is unusable.")
			break;
	}
}