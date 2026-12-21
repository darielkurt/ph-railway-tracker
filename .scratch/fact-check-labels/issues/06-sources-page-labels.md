# 06: Labels on the sources page

**What to build:** On the sources page and in the sources panel, a source we could not confirm gets the dashed Unconfirmed ? icon next to its date. Today that covers Wikipedia pages, sites not on the approved list (Context.ph, Tunnelling Journal, Gulf News, StockAnalysis, Newswav) and sites that blocked the check (BusinessMirror, Inquirer business). The pop-up says which of these it is.

**Blocked by:** 01: Show the ? label on the station panel

**Status:** resolved

- [x] Every source with an Unconfirmed verdict shows the icon, and confirmed sources show nothing
- [x] The pop-up reason distinguishes "not on our approved list" from "the site blocked our check"
- [x] The icon also shows when the sources open in the panel from a "2 sources" link

## Comments

Resolved in 7aaa0db, merged in 6319387.
Integration-tip merge on the impl branch conflicted in FactMark.astro (labels-05 added a `label` prop); RefList now passes label={factLabel(claimId.ref(id), r)}. 18 sources get the icon; no claim data or ledger changed.
