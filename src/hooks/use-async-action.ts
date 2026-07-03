import { useCallback, useRef, useState } from "react";

export function useAsyncAction<Args extends unknown[]>(
	action: (...args: Args) => void | Promise<void>,
) {
	const [pending, setPending] = useState(false);
	const inFlight = useRef(false);

	const run = useCallback(
		async (...args: Args) => {
			if (inFlight.current) return;
			inFlight.current = true;
			setPending(true);
			try {
				await action(...args);
			} finally {
				inFlight.current = false;
				setPending(false);
			}
		},
		[action],
	);

	return { pending, run };
}
