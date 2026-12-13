/*
Name: Dhruv Makwana
File: main.js
Date: 13 December 2026
JavaScript for the wildlife website page: shows/hides the comments section
and adds new comments submitted through the comment form.
*/

// functionality for showing/hiding the comments section
// (the control is now a real <button>, so it can be focused with Tab and
// activated with Enter/Space; aria-expanded tells screen readers its state)

const showHideBtn = document.querySelector('.show-hide');
const commentWrapper = document.querySelector('.comment-wrapper');

commentWrapper.style.display = 'none';

showHideBtn.onclick = function() {
  let showHideText = showHideBtn.textContent;
  if(showHideText === 'Show comments') {
    showHideBtn.textContent = 'Hide comments';
    showHideBtn.setAttribute('aria-expanded', 'true');
    commentWrapper.style.display = 'block';
  } else {
    showHideBtn.textContent = 'Show comments';
    showHideBtn.setAttribute('aria-expanded', 'false');
    commentWrapper.style.display = 'none';
  }
};

// functionality for adding a new comment via the comments form

const form = document.querySelector('.comment-form');
const nameField = document.querySelector('#name');
const commentField = document.querySelector('#comment');
const list = document.querySelector('.comment-container');
const commentsHeading = document.querySelector('.comments-heading');

// update the "Comments" heading so screen reader users are told how many
// comments are available (the heading is an aria-live region)
function updateCommentCount() {
  const count = list.querySelectorAll('li').length;
  commentsHeading.textContent = 'Comments (' + count + ' available)';
}

form.onsubmit = function(e) {
  e.preventDefault();
  submitComment();
};

function submitComment() {
  // simple client-side validation: do not add empty comments
  if(nameField.value.trim() === '') {
    nameField.focus();
    return;
  }
  if(commentField.value.trim() === '') {
    commentField.focus();
    return;
  }

  const listItem = document.createElement('li');
  const namePara = document.createElement('p');
  const commentPara = document.createElement('p');
  const nameValue = nameField.value;
  const commentValue = commentField.value;

  namePara.textContent = nameValue;
  commentPara.textContent = commentValue;

  list.appendChild(listItem);
  listItem.appendChild(namePara);
  listItem.appendChild(commentPara);

  nameField.value = '';
  commentField.value = '';

  updateCommentCount();
}
