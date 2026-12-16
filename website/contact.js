// Shows the result after the contact form has been sent.
(function () {
  var q = new URLSearchParams(location.search);
  var id = q.has("sent") ? "sent" : q.has("error") ? "failed" : null;
  var el = id && document.getElementById(id);
  if (el) { el.hidden = false; el.scrollIntoView({ block: "center" }); }
})();
