// Copyright (c) 2025, kamel and contributors
// For license information, please see license.txt

frappe.ui.form.on("Theme Settings", {
	refresh(frm) {
		if (frm.doc.slide_show) {
			frm.set_value("background_image", "");
		} else {
			frm.set_value("images", []);
		}
	},

	after_save(frm) {
		window.location.reload();
	},
});
