let startstop = false;
let FanSpeen = 0;
let Temperature = 24; // default value
let cooll = false;
let heatt = false;
let mode = 'off';

function onandof() {
  if (startstop == false) {
    startstop = true;
    document.getElementById("air").innerHTML = "يعمل";
  } else {
    startstop = false;
    document.getElementById("air").innerHTML = "لايعمل";
  }
}
function Mode() {
  if (startstop == true) {
    if (mode === "تسخين" ) {
      mode = "تبريد";
      document.getElementById("modde").innerHTML = "تبريد";
    } else {
      mode = "تسخين";
      document.getElementById("modde").innerHTML = "تسخين";
    }
  } else {
    window.alert("شغل المكيف اولا  ");
  }
}
function fanSpeed() {
  if (startstop == true) {
    if (FanSpeen < 3) {
      FanSpeen++;
      document.getElementById("speeed").innerHTML = FanSpeen;
    } else if (FanSpeen == 3) {
      FanSpeen = 1;
      document.getElementById("speeed").innerHTML = FanSpeen;
    }
  } else {
    window.alert("شغل المكيف اولا");
  }
}
function tempup() {
  if (startstop == true) {
    if (Temperature < 29) {
      Temperature++;
      document.getElementById("tempp").innerHTML = Temperature;
    } else {
      window.alert(" لا يمكن زيادة الحراره اكتر من 29c ");
    }
  } else {
    window.alert("شغل المكيف اولا");
  }
}
function tempdown() {
  if (startstop == true) {
    if (Temperature > 16) {
      Temperature--;
      document.getElementById("tempp").innerHTML = Temperature;
    } else {
      window.alert("لا يمكن خفض درجة الحراره اقل من 16c");
    }
  } else {
    window.alert("شغل المكيف اولا");
  }
}