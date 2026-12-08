flatpickr("#date", {
  dateFormat: "Y-m-d",
  minDate: "today"
});

document.getElementById('contactForm').addEventListener('submit', function(e) {
  let valid = true;
  // 이름 검사
  const name = document.getElementById('name');
  const nameError = document.getElementById('nameError');
  if (!name.value.trim()) {
    nameError.textContent = '이름을 입력해주세요.';
    valid = false;
  } else {
    nameError.textContent = '';
  }
  // 이메일 검사
  const email = document.getElementById('email');
  const emailError = document.getElementById('emailError');
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email.value.trim()) {
    emailError.textContent = '이메일을 입력해주세요.';
    valid = false;
  } else if (!emailPattern.test(email.value)) {
    emailError.textContent = '올바른 이메일 형식이 아닙니다.';
    valid = false;
  } else {
    emailError.textContent = '';
  }
  // 연락처 검사
  const phone = document.getElementById('phone');
  const phoneError = document.getElementById('phoneError');
  const phonePattern = /^\d{2,4}-\d{3,4}-\d{4}$/;
  if (!phone.value.trim()) {
    phoneError.textContent = '연락처를 입력해주세요.';
    valid = false;
  } else if (!phonePattern.test(phone.value)) {
    phoneError.textContent = '연락처는 숫자와 하이픈(-) 형식이어야 합니다. 예: 010-1234-5678';
    valid = false;
  } else {
    phoneError.textContent = '';
  }
  // 문의 유형 검사
  const type = document.getElementById('type');
  const typeError = document.getElementById('typeError');
  if (!type.value) {
    typeError.textContent = '문의 유형을 선택해주세요.';
    valid = false;
  } else {
    typeError.textContent = '';
  }
  // 배송 희망일 검사
  const date = document.getElementById('date');
  const dateError = document.getElementById('dateError');
  if (!date.value.trim()) {
    dateError.textContent = '배송 희망일을 선택해주세요.';
    valid = false;
  } else {
    dateError.textContent = '';
  }
  // 문의 내용 검사
  const message = document.getElementById('message');
  const messageError = document.getElementById('messageError');
  if (!message.value.trim() || message.value.trim().length < 10) {
    messageError.textContent = '문의 내용은 10자 이상 입력해주세요.';
    valid = false;
  } else {
    messageError.textContent = '';
  }

  e.preventDefault();

  if (valid) {
    document.getElementById('successModal').classList.add('open');
  }
});

document.getElementById('modalClose').addEventListener('click', function() {
  document.getElementById('successModal').classList.remove('open');
});
