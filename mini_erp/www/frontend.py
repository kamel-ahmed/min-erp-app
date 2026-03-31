import frappe, re, json

no_cache = 1

SCRIPT_TAG_PATTERN = re.compile(r"\<script[^<]*\</script\>")
CLOSING_SCRIPT_TAG_PATTERN = re.compile(r"</script\>")


def get_context(context):
    hooks = frappe.get_hooks()
    try:
        boot = frappe.boot.get_bootinfo()
    except Exception as e:
        boot = frappe._dict(status="Failed", error=str(e))
        print(frappe.get_traceback())

    csrf_token = frappe.sessions.get_csrf_token()

    frappe.db.commit()

    boot_json = frappe.as_json(boot, indent=None, separators=(",", ":"))
    boot_json = SCRIPT_TAG_PATTERN.sub("", boot_json)
    boot_json = CLOSING_SCRIPT_TAG_PATTERN.sub("", boot_json)
    boot_json = json.dumps(boot_json)

    sounds_list = [
        {"name": "email", "src": "/assets/frappe/sounds/email.mp3", "volume": 0.1},
        {"name": "submit", "src": "/assets/frappe/sounds/submit.mp3", "volume": 0.1},
        {"name": "cancel", "src": "/assets/frappe/sounds/cancel.mp3", "volume": 0.1},
        {"name": "delete", "src": "/assets/frappe/sounds/delete.mp3", "volume": 0.05},
        {"name": "click", "src": "/assets/frappe/sounds/click.mp3", "volume": 0.05},
        {"name": "error", "src": "/assets/frappe/sounds/error.mp3", "volume": 0.1},
        {"name": "alert", "src": "/assets/frappe/sounds/alert.mp3", "volume": 0.2}
    ]

    context.csrf_token = csrf_token
    context.sounds_list = sounds_list
    context.boot = boot if context.get("for_mobile") else boot_json
    context.trust_erp_scripts = hooks["trusterp_include_js"]

    return context
