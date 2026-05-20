## 2024-05-20 - Memoizing JSON.parse in React Child Components
**Learning:** Parent components in this app (like `Feed`) recreate item object references on every render. Trying to optimize with `React.memo` on child components (like `ObservationCard`) won't work effectively.
**Action:** Always prefer memoizing expensive internal operations (like `JSON.parse`) using `useMemo` with primitive property dependencies (like stringified fields) rather than memoizing the entire component when object references are unstable.
