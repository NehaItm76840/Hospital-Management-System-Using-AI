// Patient Registration
function registerPatient() {
    let name = document.getElementById("pname").value;
    let age = document.getElementById("page").value;
    let gender = document.getElementById("pgender").value;

    if (name === "" || age === "" || gender === "") {
        document.getElementById("registerMsg").innerHTML = "❌ Please fill all fields!";
        return;
    }

    document.getElementById("registerMsg").innerHTML =
        "✅ Patient Registered Successfully!";
}

// Appointment Booking
function bookAppointment() {
    let name = document.getElementById("aname").value;
    let doctor = document.getElementById("adoctor").value;
    let date = document.getElementById("adate").value;

    if (name === "" || doctor === "" || date === "") {
        document.getElementById("appointMsg").innerHTML = "❌ Please fill all fields!";
        return;
    }

    document.getElementById("appointMsg").innerHTML =
        "📅 Appointment Booked Successfully!";
}

// AI Symptom Checker
function checkSymptoms() {
    let input = document.getElementById("symptoms").value.toLowerCase();
    let result = "";

    if (input.includes("fever") && input.includes("cough")) {
        result = "Possible Condition: Flu or Viral Infection 🤒\nUrgency: Low to Medium";
    } 
    else if (input.includes("chest pain")) {
        result = "Possible Condition: Cardiac Issue ⚠\nUrgency: HIGH – Visit hospital immediately!";
    }
    else if (input.includes("headache") && input.includes("nausea")) {
        result = "Possible Condition: Migraine 🧠";
    } 
    else {
        result = "AI Result: Symptoms unclear. Please consult a doctor.";
    }

    document.getElementById("aiResult").innerText = result;
}