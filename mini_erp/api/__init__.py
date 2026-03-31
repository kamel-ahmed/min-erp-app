import frappe, traceback
from frappe import _


@frappe.whitelist(allow_guest=True)
def get_translations():
    if frappe.session.user != "Guest":
        language = frappe.db.get_value("User", frappe.session.user, "language")
    else:
        language = frappe.db.get_single_value("System Settings", "language")
    return {
        "language": language,
        "ar_translations": frappe.translate.get_all_translations("ar"),
        "translations": frappe.translate.get_all_translations(language),
    }


@frappe.whitelist(allow_guest=True)
def get_routes_with_children():
    routes = frappe.get_all(
        "Mini ERP Route",
        fields=[
            "name",
            "route_label",
            "route_key",
            "target_doctype",
            "is_parent",
            "icon",
        ],
        filters={"enabled": 1},
    )

    for r in routes:
        if r.get("target_doctype"):
            doctype_info = frappe.db.get_value(
                "DocType",
                r["target_doctype"],
                ["name", "module", "issingle", "is_submittable"],
                as_dict=True,
            )
            r["target_doctype_info"] = doctype_info or {}
            r["children"] = []
        else:
            child_links = (
                frappe.get_all(
                    "Mini ERP Route Child",
                    filters={"parent": r.name},
                    fields=["child_route"],
                )
                or []
            )

            children = []
            for link in child_links:
                child_route = frappe.db.get_value(
                    "Mini ERP Route",
                    link["child_route"],
                    ["name", "route_label", "route_key", "target_doctype", "icon"],
                    as_dict=True,
                )
                if not child_route:
                    continue

                if child_route.get("target_doctype"):
                    doctype_info = frappe.db.get_value(
                        "DocType",
                        child_route["target_doctype"],
                        ["name", "module", "issingle", "is_submittable"],
                        as_dict=True,
                    )
                    child_route["target_doctype_info"] = doctype_info or {}

                children.append(child_route)

            r["children"] = children

        fields = (
            frappe.get_all(
                "Mini ERP Route Field",
                filters={"parent": r.name},
                fields=["field_name", "field_label", "field_type", "show_in_list"],
                order_by="idx asc",
            )
            or []
        )

        for field in fields:
            field_info = frappe.db.get_value(
                "DocField",
                field["field_name"],
                [
                    "fieldname",
                    "label",
                    "fieldtype",
                    "options",
                    "reqd",
                    "read_only",
                    "hidden",
                    "default",
                    "in_standard_filter",
                ],
                as_dict=True,
            )
            field["field_data"] = field_info or {}

        r["fields"] = fields

    return sorted(routes, key=lambda x: x["name"])
