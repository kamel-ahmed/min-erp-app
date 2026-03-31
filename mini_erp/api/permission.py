import frappe


def has_app_permission(role="Mini ERP"):
    user = frappe.session.user
    return role in frappe.get_roles(user)
