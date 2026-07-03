import {
	useCartContext,
	useStoreProductByHandle,
} from "@colossal-sh/storefront-sdk";
import { useParams } from "@tanstack/react-router";
import { Loader2, ShoppingBag } from "lucide-react";
import { Button } from "#/components/ui/button";
import { useAsyncAction } from "#/hooks/use-async-action";
import { STORE_UID } from "#/lib/constants";

export function ProductAddToCart() {
	const { handle } = useParams({ strict: false }) as { handle: string };
	const { data } = useStoreProductByHandle(STORE_UID, handle);
	const { addItem } = useCartContext();
	const product = data?.productByHandle;
	const { pending: adding, run: handleClick } = useAsyncAction(() => {
		if (product) return addItem(product.uid);
	});

	if (!product) return null;

	return (
		<div>
			<Button
				size="lg"
				disabled={adding}
				className="w-full gap-2 text-sm cursor-pointer"
				onClick={handleClick}
			>
				{adding ? (
					<Loader2 className="h-4 w-4 animate-spin" />
				) : (
					<ShoppingBag className="h-4 w-4" />
				)}
				{adding ? "Adding…" : "Add to Bag"}
			</Button>
		</div>
	);
}
