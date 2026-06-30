let percentage = Number(prompt("Enter your percentage: "));

if (percentage > 100 || percentage < 0) {
  alert("Invalid Retry!");
} else if (percentage >= 90) {
  alert("Grade A+");
} else if (percentage >= 80) {
  alert("Grade A");
} else if (percentage >= 70) {
  alert("Grade B");
} else if (percentage >= 60) {
  alert("Grade C");
} else if (percentage >= 50) {
  alert("Grade D");
} else if (percentage >= 40) {
  alert("Grade E");
} else {
  alert("You Have Failed");
}
