// Copyright (c) 2025, kamel & Waleed AboHashima and contributors
// For license information, please see license.txt

frappe.ui.form.on("Mini ERP Route", {
    is_parent(frm) {
        if (frm.doc.is_parent) {
            frm.set_value("target_doctype", null);
            frm.clear_table("fields");
            frm.refresh_field("fields");
        }
    },
    target_doctype(frm) {
        frm.clear_table("fields");
        if (frm.doc.target_doctype) {
            frappe.dom.freeze("Fetching Fields...");
            frappe.call({
                method: "mini_erp.mini_erp.doctype.mini_erp_route.mini_erp_route.get_mandatory_and_default_fields",
                args: {
                    doctype: frm.doc.target_doctype
                },
                callback: function (r) {
                    if (r.message) {
                        r.message.forEach(f => {
                            frm.add_child("fields", {
                                field_name: f.name,
                                field_label: f.label,
                                field_type: f.fieldtype,
                                default_value: f.default
                            });
                        });
                        frm.refresh_field("fields");
                    }
                },
                always: function () {
                    frappe.dom.unfreeze();
                }
            });
        }
        frm.refresh_field("fields");
    },
    setup(frm) {
        frm.fields_dict["fields"].grid.get_field("field_name").get_query = function (doc, cdt, cdn) {
            if (!doc.target_doctype) {
                return {};
            }
            return {
                query: "mini_erp.mini_erp.doctype.mini_erp_route.mini_erp_route.get_doctype_fields",
                filters: {
                    parent: doc.target_doctype
                }
            };
        };
    },

});

frappe.ui.form.on("Mini ERP Route Field", {
    field_name(frm, cdt, cdn) {
        let row = locals[cdt][cdn];

        if (row.field_name && frm.doc.target_doctype) {
            frappe.db.get_list("DocField", {
                fields: ["label", "fieldtype"],
                filters: {
                    parent: frm.doc.target_doctype,
                    name: row.field_name
                },
                limit: 1
            }).then(r => {
                if (r && r.length > 0) {
                    frappe.model.set_value(cdt, cdn, "field_label", r[0].label);
                    frappe.model.set_value(cdt, cdn, "field_type", r[0].fieldtype);
                } else {
                    frappe.model.set_value(cdt, cdn, "field_label", null);
                    frappe.model.set_value(cdt, cdn, "field_type", null);
                }
            });
        } else {
            frappe.model.set_value(cdt, cdn, "field_label", null);
            frappe.model.set_value(cdt, cdn, "field_type", null);
        }
    }
});