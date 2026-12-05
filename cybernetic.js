const base_value = 100;
let material_value = 0;
let condition_value = 0;
let interface_value = 0;
let addon_value = 0;
let setbonus_value = 0;
function validateSetBonuses()
{
	// Tactical
	let tactical_html = document.getElementById("tactical");
	let tactical_conditions = material_value == 50 && condition_value ==0 && interface_value >= 45 && addon_value == 130;
	if (tactical_conditions)
	{
		setbonus_value = 100;
		tactical_html.innerHTML = "[Conditions Met]";
		tactical_html.style.color = "green";
	}
	else
	{
		setbonus_value = 0
		tactical_html.innerHTML = "[Conditions Unmet]";
		tactical_html.style.color = "red";
	}
	
	// Deluxe
	let deluxe_html = document.getElementById("deluxe");
	let deluxe_conditions = material_value == 200 && condition_value == 0 && interface_value == 120;
	if (deluxe_conditions)
	{
		setbonus_value = 200;
		deluxe_html.innerHTML = "[Conditions Met]";
		deluxe_html.style.color = "green";
	}
	else
	{
		setbonus_value = tactical_conditions ? 100 : 0;
		deluxe_html.innerHTML = "[Conditions Unmet]";
		deluxe_html.style.color = "red";
	}
}
function onAnyChange()
{
	validateSetBonuses()
	subtotal = base_value + material_value + condition_value + interface_value + addon_value + setbonus_value;
	total = subtotal<=50 ? 50 : subtotal;
	document.getElementById("subtotal").innerHTML = subtotal;
	document.getElementById("total").innerHTML = total;
}

function onMaterialChange(type)
{
	switch (type)
	{
		case "carbon":
			material_value = 50;
			break;
		case "gold":
			material_value = 200;
			break;
		case "aluminum":
			material_value = 0;
			break;
	}
	onAnyChange()
}

function onConditionChange(type)
{
	switch (type)
	{
		case "wears":
			condition_value = -35;
			break;
		case "damages":
			condition_value = -85;
			break;
		case "none":
			condition_value = 0;
			break;
	}
	onAnyChange()
}

function onInterfaceChange(type)
{
	switch (type)
	{
		case "emgplus":
			interface_value = 45;
			break;
		case "neural":
			interface_value = 120;
			break;
		case "unspecified":
			interface_value = -60;
			break;
		case "emg":
			interface_value = 0;
			break;
	}
	onAnyChange()
}

function onAddonChange()
{
	let armored_value = document.getElementById("armored").checked ? 50 : 0;
	let blade_value = document.getElementById("blade").checked ? 80 : 0;
	addon_value = armored_value + blade_value;
	onAnyChange()
}

function questionMark(type)
{
	switch (type)
	{
		case "tactical":
			alert("Carbon Composite\nEMG+ or Neural Interface\nNo wear or damage\nArmored and blade")
			break;
		case "deluxe":
			alert("Gold Plated\nNeural Interface\nNo wears or damages\nWith or without add-ons")
			break;
	}
}