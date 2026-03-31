import frappe

def boot_session(bootinfo):
    bootinfo.theme_settings = frappe.get_single("Theme Settings").as_dict()



def website_boot(context):
    pass
    # context["boot"].setdefault("theme_settings", frappe.get_single("Theme Settings").as_dict())