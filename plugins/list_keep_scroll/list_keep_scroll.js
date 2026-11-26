// list_keep_scroll: put the message list back where it was after a refresh rebuilt it (see the .php).
// Anchors on the messages in view, not on the pixel offset, so new mail arriving above them
// doesn't shift what you were looking at. At the very top nothing is kept, so new mail stays in view.
(function () {
    if (!window.rcmail) return;
    var saved = null;
    function box() {
        var l = rcmail.message_list;
        return document.getElementById('messagelist-content') || (l && l.list && l.list.parentNode);
    }
    function save() {   // the visible rows and their offsets
        var b = box(), l = rcmail.message_list;
        saved = null;
        if (!b || !l || !l.tbody || !l.tbody.rows || b.scrollTop <= 0) return;
        var top = b.getBoundingClientRect().top, bottom = top + b.clientHeight, rows = l.tbody.rows;
        saved = { scroll: b.scrollTop, rows: [] };
        for (var i = 0; i < rows.length; i++) {
            var r = rows[i].getBoundingClientRect();
            if (r.top >= bottom) break;
            if (r.bottom > top && r.height && rows[i].id) saved.rows.push({ id: rows[i].id, off: r.top - top });
        }
    }
    function restore() {   // the first of them that still exists goes back to its place
        var s = saved, b = box();
        saved = null;
        if (!s || !b) return;
        var target = s.scroll, btop = b.getBoundingClientRect().top;
        for (var i = 0; i < s.rows.length; i++) {
            var row = document.getElementById(s.rows[i].id);
            if (row && row.offsetHeight) { target = b.scrollTop + row.getBoundingClientRect().top - btop - s.rows[i].off; break; }
        }
        if (Math.abs(target - b.scrollTop) >= 1) b.scrollTop = target;   // unchanged list: don't stop a scroll in progress
    }
    // 'refresh' = the periodic one, 'check-recent' = the Refresh button. Handlers return nothing: false would cancel.
    ['refresh', 'check-recent'].forEach(function (a) {
        rcmail.addEventListener('request' + a, function () { save(); });
        rcmail.addEventListener('responseafter' + a, function () { restore(); });
    });
})();
