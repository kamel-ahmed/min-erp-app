import frappe

from frappe.model.document import Document


class MiniERPRoute(Document):
    pass


@frappe.whitelist()
@frappe.validate_and_sanitize_search_inputs
def get_doctype_fields(doctype, txt, searchfield, start, page_len, filters):
    return frappe.db.sql(
        """
        (
            -- Real fields: return all matches
            SELECT name, label, fieldtype
            FROM `tabDocField`
            WHERE parent = %(parent)s
              AND label LIKE %(txt)s
        )
        UNION
        (
            -- Layout fields: return distinct by fieldtype
            SELECT MIN(name) as name, fieldtype as label, fieldtype
            FROM `tabDocField`
            WHERE parent = %(parent)s
              AND fieldtype LIKE %(txt)s
            GROUP BY fieldtype
        )
        ORDER BY label
        LIMIT %(start)s, %(page_len)s
    """,
        {
            "parent": filters.get("parent"),
            "txt": f"%{txt}%",
            "start": start,
            "page_len": page_len,
        },
    )


@frappe.whitelist()
def get_mandatory_and_default_fields(doctype):
    fields = frappe.get_all(
        "DocField",
        filters={"parent": doctype, "reqd": 1, "hidden": 0},
        fields=["fieldname", "label", "fieldtype", "default", "name"],
        order_by="idx asc",
    )
    return fields
