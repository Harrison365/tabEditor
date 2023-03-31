const title = document.getElementsByTagName("title");
const head = document.getElementsByTagName("head");
// if (title[0].innerText) {
//   console.log(title[0].innerText);
// } else {
if (title[0]?.innerText) {
  console.log(title[0]?.innerText);
} else {
  console.log(head);
}
// }
