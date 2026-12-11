const enquiryType = document.querySelector('#enquiry-form select[name="inquiry_type"]');

if (enquiryType && new URLSearchParams(window.location.search).get('enquiry') === 'teaching') {
  enquiryType.value = 'teaching';
}
