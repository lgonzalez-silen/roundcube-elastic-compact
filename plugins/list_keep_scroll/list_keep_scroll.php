<?php
/**
 * list_keep_scroll: keep the message list where it was when the periodic refresh (or "check mail") reloads it.
 * When anything changed in the open folder (new mail, a flag set elsewhere), Roundcube's refresh empties the list
 * and adds every row again (program/actions/mail/check_recent.php), which puts the list back at the top. Skin-independent.
 */
class list_keep_scroll extends rcube_plugin
{
    public $task = 'mail';

    public function init()
    {
        $rc = rcmail::get_instance();
        if ($rc->output && $rc->output->type == 'html' && empty($rc->action)) {   // the mailbox view only
            $this->include_script('list_keep_scroll.js');
        }
    }
}
