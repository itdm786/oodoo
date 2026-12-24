import { Component, signal, t, useProps } from "@odoo/owl";

import { Dropdown } from "@web/core/dropdown/dropdown";
import { DropdownItem } from "@web/core/dropdown/dropdown_item";
import { rpc } from "@web/core/network/rpc";
import { useService } from "@web/core/utils/hooks";
import { useDebounced } from "@web/core/utils/timing";

/** Roles of a user on its avatar card. Administrators can add and remove them in place. */
export class AvatarCardRoles extends Component {
    static template = "mail.AvatarCardRoles";
    static components = { Dropdown, DropdownItem };

    searchTerm = signal("");
    /** @type {import("@odoo/owl").Signal<import("models").ResRole[]>} */
    searchedRoles = signal([]);

    setup() {
        this.store = useService("mail.store");
        this.props = useProps({ user: t.instanceOf(this.store["res.users"]) });
        this.debouncedSearchRoles = useDebounced(() => this.searchRoles(), 250);
    }

    /** Same rights as managing the roles themselves. */
    get canEdit() {
        return Boolean(this.store.self_user?.is_admin);
    }

    async searchRoles() {
        const { store_data, role_ids } = await rpc("/mail/role/search", {
            search_term: this.searchTerm(),
        });
        this.store.insert(store_data);
        this.searchedRoles.set(role_ids.map((id) => this.store["res.role"].get(id)));
    }

    /** @param {InputEvent} ev */
    onInputSearch(ev) {
        this.searchTerm.set(ev.target.value);
        this.debouncedSearchRoles();
    }

    onOpenedPicker() {
        this.searchTerm.set("");
        this.searchRoles();
    }

    /** @param {import("models").ResRole} role */
    hasRole(role) {
        return this.props.user.role_ids.includes(role);
    }

    /**
     * @param {import("models").ResRole} role
     * @param {boolean} assigned
     */
    async setRole(role, assigned) {
        const data = await rpc("/mail/user/set_role", {
            assigned,
            role_id: role.id,
            user_id: this.props.user.id,
        });
        this.store.insert(data);
    }
}
