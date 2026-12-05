const base_value = 150;
let counterfeit_value = 0;
let production_run_value = 0;
let historical_value = 0;
let packing_value = 0;
let deluxe_value = 0;
let doublemeat_value = 0;

function onInput()
{
	validateProductionDate()
	validatePackingFacility()
	deluxe_value = document.getElementById("deluxe").checked ? 300 : 0;
	doublemeat_value = document.getElementById("doublemeat").checked ? 800 : 0;
	counterfeitCheck()
	subtotal = base_value + counterfeit_value + production_run_value + historical_value + packing_value + deluxe_value + doublemeat_value;
	total = subtotal<=40 ? 40 : subtotal;
	document.getElementById("subtotal").innerHTML = subtotal;
	document.getElementById("total").innerHTML = total;
}
function validateProductionDate()
{
	let production_date = document.getElementById("production_date").value
	// Counterfeit check (part 1)
	const dateregex = /^(0[1-9]|1[0-2])\/\d{3}$/;
	if (!dateregex.test(production_date))
	{
		production_run_value = -9999;
		document.getElementById("production_run").innerHTML="Invalid (value set to 40)";
	}
	else
	{
		// Separate production month and year to ease programming
		let production_year = parseInt(production_date.split('/')[1])
		// Counterfeit check (part 2)
		let valid_year_range = (425 <= production_year && production_year <= 429) || (432 <= production_year && production_year <= 438)
		// First Production Run check (01/425 - 12/429)
		if (425 <= production_year && production_year <= 429)
		{
			production_run_value = 80;
			document.getElementById("production_run").innerHTML="First (+80C)";
		}
		else if (!valid_year_range)
		{
			production_run_value = -9999;
			document.getElementById("production_run").innerHTML="Invalid (value set to 40)";
		}
		else 
		{
			production_run_value = 0;
			document.getElementById("production_run").innerHTML="Second (no value change)";
		}
	}
	// Historical check (very first and very last month)
	if (production_date=="01/425" || production_date=="12/438")
		{
			historical_value = 50;
			document.getElementById("historical_bonus").innerHTML="[Conditions Met]";
			document.getElementById("historical_bonus").style.color="green";
		}
		else
		{
			historical_value = 0;
			document.getElementById("historical_bonus").innerHTML="[Conditions Unmet]";
			document.getElementById("historical_bonus").style.color="red";
		}
	
}

function validatePackingFacility()
{
	let high_quality_facilities = [1, 2, 5, 8, 21, 34];
	let low_quality_facilities = [7, 15, 18, 26, 31];
	let packing_facility = parseInt(document.getElementById("facility").value);
	let packing_facility_quality = "Standard";
	high_quality_facilities.forEach((value) => {
		packing_facility_quality = packing_facility == value ? "High" : packing_facility_quality;
	})
	low_quality_facilities.forEach((value) => {
		packing_facility_quality = packing_facility == value ? "Low" : packing_facility_quality;
	})
	packing_facility_quality = 1 <= packing_facility && packing_facility <= 35 ? packing_facility_quality : "Counterfeit";
	switch (packing_facility_quality)
	{
		case "Standard":
			packing_value = 0;
			document.getElementById("facility_quality").innerHTML = "Standard (no value change)";
			break;
		case "High":
			packing_value = 50;
			document.getElementById("facility_quality").innerHTML = "High (+50C)";
			break;
		case "Low":
			packing_value = -50;
			document.getElementById("facility_quality").innerHTML = "Low (-50C)";
			break;
		case "Counterfeit":
			packing_value = -9999;
			document.getElementById("facility_quality").innerHTML="Invalid (value set to 40)";
			break;
		default:
			packing_value = -9999;
			document.getElementById("facility_quality").innerHTML="Invalid (value set to 40)";
			break;
	}
}

function counterfeitCheck()
{
	let counterfeit_categories = [
		"packaging",
		"davre_logo",
		"undeluxe",
		"misc_counterfeit"
	]
	counterfeit_value = 0
	counterfeit_categories.forEach((category) => {
		counterfeit_value = document.getElementById(category).checked ? -9999 : counterfeit_value;
	})
	counterfeit_value = document.getElementById("sticker").checked && production_run_value == 0 ? -9999 : counterfeit_value;
}

function questionMark(type)
{
	switch (type)
	{
		case "counterfeit":
			alert("Counterfeit dates and production facilities are caught by the site itself.\nUse the Ribwich Appraisal Guide in game to determine the authenticity of the stickers.\nIf a ribwich is counterfeit, the value is set to 40, regardless of other conditions.")
			break;
		case "production_date":
			alert("First production run: 01/425-12/429. +80C bonus for first production run Ribwich\nSecond production run: 01/432-12-438. No credit bonus.\nRibwich produced on the very first month (01/425) and the very last month (12/438) are worth +50 credits for historical reasons.\nAny date that is invalid or outside of the given ranges are considered counterfeit.")
			break;
		case "packing_facility":
			alert("High Quality facilities: 1, 2, 5, 8, 21, 34. +50C bonus.\nLow Quality facilities: 7, 15, 18, 26, 31. -50C penalty.\nThere are 35 packing facilities in total. If the packing facility number is outside of the 1-35 range, then the Ribwich is counterfeit.")
			break;
		case "sticker":
			alert("Counterfeit only in the case of 2nd production run Ribwich.")
			break;
		case "undeluxe":
			alert("Only sesame seeds or double pickles are present, but not both.")
			break;
	}
}