import { BaseOptionComponent } from "@html_builder/core/base_option_component";
import { useProps, t } from "@odoo/owl";
import { _t } from "@web/core/l10n/translation";

export class ProductsDesignPanel extends BaseOptionComponent {
    static template = "website_sale.ProductsDesignPanel";
    static components = {
        ...BaseOptionComponent.components,
    };
    props = useProps({
        label: t.string().optional("Design"),
        recordName: t.string().optional(),
        showLists: t.boolean().optional(true),
        showSecondaryImage: t.boolean().optional(false),
        openByDefault: t.boolean().optional(false),
        isProductsBlock: t.boolean().optional(false),
    });

    get thumbBgTooltip() {
        if (this.props.isProductsBlock) {
            // the color only applies to the block
            return undefined;
        }
        if (this.props.recordName === "wishlist_opt_products_design_classes") {
            return _t(
                "Background color behind product images. It also changes the background of the shop,"
                + " cart, checkout, comparison and configuration popups."
            );
        }
        return _t(
            "Background color behind product images. Also applied to product images in the cart,"
            + " checkout, comparison and configuration popups."
        );
    }
}
