# BUGFIX – OrderList Component

## Bug 1: Missing userId dependency

Symptom:
Orders do not update when a different user logs in.

Cause:
The useEffect dependency array is empty.

Fix:
Added userId to the dependency array.

## Bug 2: No API error handling

Symptom:
API failures are not displayed to the user.

Cause:
The fetch request has no proper error handling.

Fix:
Added try/catch, response validation and error state.

## Bug 3: Timer memory leak

Symptom:
The timer continues running after leaving the screen.

Cause:
setInterval was not cleared.

Fix:
Added clearInterval inside the useEffect cleanup.

## Bug 4: Stale timer state

Symptom:
The timer may repeatedly display an outdated value.

Cause:
The interval uses a stale seconds variable.

Fix:
Used a functional state update.

## Bug 5: Mutating state directly

Symptom:
Removing an order may not update the UI correctly.

Cause:
splice modifies the original orders array.

Fix:
Used filter to create a new array.

## Bug 6: Duplicate quantity updates

Symptom:
Quantity increases twice after one long press.

Cause:
setOrders was called twice.

Fix:
Updated the quantity only once.

## Bug 7: Incorrect removal after searching

Symptom:
The wrong order may be removed.

Cause:
The filtered list index was used instead of the order ID.

Fix:
Removal now uses the unique order ID.

## Bug 8: Case-sensitive search

Symptom:
Searching with different letter cases may return unexpected results.

Cause:
The search did not normalize text.

Fix:
Used toLowerCase() and trim().

## Bug 9: Unstable list keys

Symptom:
React Native may reuse the wrong list item after updates.

Cause:
Array indexes were used as keys.

Fix:
Used the order ID as the key.

## Most Important Fix

If this application were live, I would first fix the missing userId dependency and API request handling.

Incorrect user-specific order data can affect what customers see. Reliable data loading and error handling are essential for a trustworthy ordering experience.