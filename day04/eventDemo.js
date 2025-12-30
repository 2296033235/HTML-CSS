import { printlog } from "./utils.js";


let btn = document.querySelector('#btn');
btn.addEventListener('click', function() {
  printlog('点击了');
});
password.addEventListener('mouseenter', function() {
  console.log("我跳进来啦");
});
password.addEventListener('mouseleave', function() {
  console.log("我又跳出去啦");
});
username.addEventListener('focus', function() {
  console.log("我被聚焦了");
});
username.addEventListener('blur', function() {
  console.log("我被取消聚焦了");
});
username.addEventListener('keydown', function() {
  console.log("我被按下了");
});
username.addEventListener('keyup', function() {
  console.log("我被抬起来了");
});
email.addEventListener('input', function() {
  console.log("我入了");
});
email.addEventListener('submit', function() {
  console.log("我交了");
});