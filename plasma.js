const base_value = 300;
let wear_value = 0;
let condition_value = 0;
let color_value = 0;
let manufacturer_bonus = 0;
function validateManufacturer()
{
	let seal = document.getElementById("seal").value;
	let manufacturers = ["WLD", "ZHS", "RNR", "IGN"]
	let seal_valid = false;
	let no_wears_condition = document.getElementById("no_wear").checked;
	let no_cracked_condition = !document.getElementById("cracked").checked;
	let no_screws_condition = !document.getElementById("exposed_screws").checked;
	let no_reinforced_condition = !document.getElementById("reinforced").checked;
	switch (seal)
	{
		case "WLD":
			if (color_value<=0)
			{
				manufacturer_bonus = 60;
				seal_valid = true;
			}
			break;
		case "ZHS":
			if (no_wears_condition && no_cracked_condition && no_screws_condition && color_value == 0)
			{
				manufacturer_bonus = 120;
				seal_valid = true;
			}
			break;
		case "RNR":
			if (no_cracked_condition && color_value == 0)
			{
				manufacturer_bonus = 120;
				seal_valid = true;
			}
			break;
		case "IGN":
			if (no_wears_condition && no_cracked_condition && no_screws_condition && no_reinforced_condition && color_value == 150)
			{
				manufacturer_bonus = 750;
				seal_valid = true;
			}
			break;
	}
	manufacturers.forEach((manufacturer) => {
		document.getElementById(manufacturer).innerHTML = "[Conditions Unmet]";
		document.getElementById(manufacturer).style.color = "red";
	})
	manufacturer_bonus = seal_valid ? manufacturer_bonus : 0;
	if (seal_valid) 
	{
		document.getElementById(seal).innerHTML = "[Conditions Met]"
		document.getElementById(seal).style.color = "green";
	}
}
function onAnyChange()
{
	validateManufacturer()
	subtotal = base_value + wear_value + condition_value + color_value + manufacturer_bonus;
	total = subtotal<=90 ? 90 : subtotal;
	document.getElementById("subtotal").innerHTML = subtotal;
	document.getElementById("total").innerHTML = total;
}

function onConditionChange(type)
{
	switch (type)
	{
		case "light_wear":
			wear_value = -45;
			break;
		case "heavy_wear":
			wear_value = -90;
			break;
		case "none":
			wear_value = 0;
			break;
	}
	let cracked = document.getElementById("cracked").checked ? -150 : 0;
	let exposed_screws = document.getElementById("exposed_screws").checked ? -30 : 0
	let reinforced = document.getElementById("reinforced").checked ? 60 : 0;
	condition_value = cracked+exposed_screws+reinforced;
	onAnyChange()
}

function onPlasmaColorChange(type)
{
	switch (type)
	{
		case "high":
			color_value = 150;
			break;
		case "low":
			color_value = -150;
			break;
		case "standard":
			color_value = 0;
			break;
	}
	onAnyChange()
}

function questionMark(type)
{
	switch (type)
	{
		case "WLD":
			alert("Cartridge Condition: Any\nColor: Standard or Low Grade\nSeal: Always")
			break;
		case "ZHS":
			alert("Cartridge Condition: None or Reinforced\nColor: Standard\nSeal: Always")
			break;
		case "RNR":
			alert("Cartridge Condition: Any, except Cracks\nColor: Standard\nSeal: Always")
			break;
		case "IGN":
			alert("Cartridge Condition: None\nColor: High-Grade\nSeal: Always")
			break;
	}
}