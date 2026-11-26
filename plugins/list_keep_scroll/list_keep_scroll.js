// list_keep_scroll: put the message list back where it was after a refresh rebuilt it (see the .php).
// Anchors on the message at the top of the view, not on the pixel offset, so new mail arriving above it
// doesn't shift what you were looking at. At the very top nothing is kept, so new mail stays in view.
(function () {
    if (!window.rcmail) return;
    var saved = null;
    function box() {
        var l = rcmail.message_list;
        return document.getElementById('messagelist-content') || (l && l.list && l.list.parentNode);
    }
    function save() {
        var b = box(), l = rcmail.message_list;
        saved = null;
        if (!b || !l || !l.tbody || b.scrollTop <= 0) return;
        var top = b.getBoundingClientRect().top, rows = l.tbody.rows;
        saved = { scroll: b.scrollTop };
        for (var i = 0; i < rows.length; i++) {
            var r = rows[i].getBoundingClientRect();
            if (r.bottom > top && rows[i].id) { saved.id = rows[i].id; saved.off = r.top - top; break; }
        }
    }
    function restore() {
        var s = saved, b = box();
        saved = null;
        if (!s || !b) return;
        var row = s.id && document.getElementById(s.id);
        if (row) b.scrollTop += row.getBoundingClientRect().top - b.getBoundingClientRect().top - s.off;
        else b.scrollTop = s.scroll;   // that message is gone (deleted or moved): same height instead
    }
    // 'refresh' = the periodic one, 'check-recent' = the Refresh button. Handlers return nothing: false would cancel.
    ['refresh', 'check-recent'].forEach(function (a) {
        rcmail.addEventListener('request' + a, function () { save(); });
        rcmail.addEventListener('responseafter' + a, function () { restore(); });
    });
})();
