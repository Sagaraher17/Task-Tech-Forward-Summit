const eventName        = "TechForward Summit 2026";  
let ticketPrice         = 0;                         
let attendeeAge         = 0;                        
let isRegistered        = false;                    
let attendeeCompany;                                 
const noWorkshop        = null;                      
const seatId            = 10024n;                   
const uniqueFormToken   = Symbol("registrationForm");
function hoistingDemo() {
  console.log(demoVar);           
  var demoVar = "assigned value";
  console.log(demoVar);          

  console.log(hoistedGreeting());
  function hoistedGreeting() {
    return "Function declarations are hoisted with their full body.";
  }
}
hoistingDemo();
const attendee = {
  name: "",
  email: "",
  age: 0,
  company: "",
  jobRole: "",
  ticketType: "",
  attendanceMode: "In-Person",
  mealPreference: "Vegetarian",
  registrationStatus: "Pending"
};
function getTicketPrice(ticketType) {
  switch (ticketType) {
    case "Standard":
      return 2999;
    case "Professional":
      return 4999;
    case "Executive":
      return 7499;
    default:
      return 0;
  }
}
function getDiscountRate(age, ticketType) {
  const isStudentEligible =
    age <= 25 && (ticketType === "Standard" || ticketType === "Professional");
  const isEarlyBirdEligible = ticketType === "Professional";

  const studentRate   = 0.15;
  const earlyBirdRate = 0.10;
  if (isStudentEligible && isEarlyBirdEligible) {
    return studentRate > earlyBirdRate ? studentRate : earlyBirdRate;
  } else if (isStudentEligible) {
    return studentRate;
  } else if (isEarlyBirdEligible) {
    return earlyBirdRate;
  } else {
    return 0;
  }
}
function calculateSubtotal(price, quantity) {
  return price * quantity; 
}
function calculateDiscount(price, discountRate) {
  return price * discountRate;
}
function calculateFinalAmount(price, discountAmount) {
  return price - discountAmount;
}
function getEligibilityMessage(age, attendanceMode) {
  if (age < 16) {
    return "Attendee does not meet the minimum age requirement.";
  } else if (age >= 16 && attendanceMode === "Virtual") {
    return "Eligible to attend virtually.";
  } else {
    return "Eligible to attend in person.";
  }
}
function buildRegistrationSummary(attendeeObj, discountRate, finalAmount) {
  const discountLabel = discountRate > 0 ? `${discountRate * 100}% applied` : "None";
  return {
    name: attendeeObj.name,
    ticketType: attendeeObj.ticketType,
    attendanceMode: attendeeObj.attendanceMode,
    mealPreference: attendeeObj.mealPreference,
    discountLabel: discountLabel,
    finalAmount: finalAmount,
    registrationStatus: attendeeObj.registrationStatus
  };
}
const form         = document.getElementById("registrationForm");
const formError     = document.getElementById("formError");
const summaryCard   = document.getElementById("summaryCard");
const summaryList   = document.getElementById("summaryList");

form.addEventListener("submit", function handleRegistration(event) {
  event.preventDefault();
  const rawName            = form.fullName.value.trim();
  const rawEmail           = form.email.value.trim();
  const rawPhone           = form.phone.value.trim();
  const rawAge             = form.age.value;             
  const rawCompany         = form.company.value.trim();
  const rawJobRole         = form.jobRole.value.trim();
  const rawTicketType      = form.ticketType.value;
  const rawWorkshopChoice  = form.workshopChoice.value;
  const rawAttendanceMode  = form.attendanceMode.value;
  const rawMealPreference  = form.mealPreference.value;
  const rawAgreeTerms      = form.agreeTerms.checked;    
  const numericAge      = Number(rawAge);                
  const hasTicketType   = Boolean(rawTicketType);         
  const ageForDisplay    = String(numericAge);            

  attendeeAge   = numericAge;
  ticketPrice   = getTicketPrice(rawTicketType);
  attendeeCompany = rawCompany;
  const isFormValid =
    rawName !== "" &&
    rawEmail !== "" &&
    rawPhone !== "" &&
    !Number.isNaN(numericAge) && numericAge > 0 &&
    hasTicketType &&
    rawAttendanceMode !== "" &&
    rawAgreeTerms === true;
  if (!isFormValid) {
    formError.textContent = "Please complete all required fields and accept the terms before registering.";
    formError.hidden = false;
    summaryCard.hidden = true;
    isRegistered = false;
    attendee.registrationStatus = "Pending";
    return;
  }
  formError.hidden = true;
  attendee.name               = rawName;
  attendee.email               = rawEmail;
  attendee.age                 = numericAge;
  attendee.company             = rawCompany;
  attendee.jobRole             = rawJobRole;
  attendee.ticketType          = rawTicketType;
  attendee.attendanceMode      = rawAttendanceMode;
  attendee.mealPreference      = rawMealPreference;
  attendee.registrationStatus  = "Confirmed"; 
  attendee.workshopChoice = rawWorkshopChoice;
  let mealNote;
  switch (rawMealPreference) {
    case "Vegan":
      mealNote = "Vegan meals will be served separately.";
      break;
    case "Vegetarian":
      mealNote = "Vegetarian meals included by default.";
      break;
    default:
      mealNote = "Standard meal service included.";
  }
  const quantity        = 1; 
  const subtotal          = calculateSubtotal(ticketPrice, quantity);
  const discountRate      = getDiscountRate(numericAge, rawTicketType);
  const discountAmount    = calculateDiscount(subtotal, discountRate);
  const finalAmount       = calculateFinalAmount(subtotal, discountAmount);
  const eligibilityMsg    = getEligibilityMessage(numericAge, rawAttendanceMode);
  isRegistered = true;
  const summary = buildRegistrationSummary(attendee, discountRate, finalAmount);
  summaryList.innerHTML = `
    <dt>Attendee</dt><dd>${summary.name} (age ${ageForDisplay})</dd>
    <dt>Ticket</dt><dd>${summary.ticketType} — ₹${ticketPrice.toLocaleString("en-IN")}</dd>
    <dt>Mode</dt><dd>${summary.attendanceMode}</dd>
    <dt>Meal</dt><dd>${summary.mealPreference} — ${mealNote}</dd>
    <dt>Discount</dt><dd>${summary.discountLabel}</dd>
    <dt>Final Amount</dt><dd>₹${finalAmount.toLocaleString("en-IN")}</dd>
    <dt>Status</dt><dd>${summary.registrationStatus}</dd>
    <dt>Eligibility</dt><dd>${eligibilityMsg}</dd>`;
  summaryCard.hidden = false;
});
form.addEventListener("reset", function () {
  formError.hidden = true;
  summaryCard.hidden = true;
  attendee.registrationStatus = "Pending";
  isRegistered = false;
});