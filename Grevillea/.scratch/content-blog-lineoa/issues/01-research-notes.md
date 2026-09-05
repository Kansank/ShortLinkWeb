# Grevillea symptom research — primary-source review

Prepared for **หมอต้นเกรวิเลีย (Grevillea Doctor)**, 2026-09-05.

> ⚠️ **Superseded scoping assumption — see [ticket 06](06-verify-thai-cultivars.md).** The "Scope note on
> species" below assumed *G. robusta* is the primary target based on inference from the README alone. The
> user has since confirmed the actual popular Thai cultivars are flowering garden hybrids in the
> *G. banksii*/*G. pteridifolia* lineage (เหลืองเลื้อย/'Bush Lemon', ม่วงแคระ/'Dorothy Gordon',
> แดงเม่น/'Scarlet Moon') — these are the **primary** target, and *G. robusta* is secondary, the reverse of
> what this document assumes. Sections 1 (transplant shock), 2 (termites), and especially 3 (natural
> pre-flowering leaf drop) contain *G. robusta*-specific claims that don't transfer to the primary cultivars
> — see the corrections marked ⚠️ in [01-curate-symptom-list.md](01-curate-symptom-list.md)'s final table.
> This file is kept as-is for its source material and mechanisms (still valid), not for its species framing.

**Scope note on species.** The repo README and `scripts/seed-sheet.mjs` show the app targets Thai-grown
*Grevillea robusta* (สนเกรวิลเลีย / สนทอง) plus *G. banksii*. That matters: several findings below are
*G. robusta*-specific (semi-deciduous habit, strong taproot with few laterals, tropical pathogens) and do
**not** generalise to the shrubby garden Grevillea hybrids that most Australian garden writing describes.
Where a finding is species-specific this is flagged.

**Confidence rubric used**

| Rating | Meaning |
|---|---|
| **High** | Peer-reviewed primary research, or a first-party institutional botanical/forestry database (Flora of Australia, PlantNET, PROSEA, ICRAF, EPPO, CSIRO). |
| **Medium-High** | Australian native-plant specialist horticulture (ANPSA, APS state societies, specialist native nurseries, ABC Gardening Australia). |
| **Medium** | Reputable but general institutional horticulture (university extension services) applied to Grevillea by inference. |
| **Low** | Generic garden blogs, forums, AI-content farms. Flagged explicitly, never used alone. |

---

## 1. Transplant shock — is Proteaceae / proteoid-root physiology special?

### What the primary literature actually supports

**Cluster (proteoid) roots sit in the topmost soil layer, and Proteaceae are largely non-mycorrhizal.**
The Plants in Action case study on cluster roots (Australian Society of Plant Scientists teaching text,
citing Lamont's work) states that in *Banksia serrata* clusters "form on basal laterals so that they are
abundant near the soil surface where most nutrients are found", and — critically — "few species with
cluster roots are mycorrhizal, implying that root clusters fulfil a similar role to mycorrhizal fungi"
(https://www.rseco.org/content/case-study-41-cluster-proteoid-roots.html). This is a genuine mechanistic
difference from generic garden plants: a transplanted Grevillea has **no mycorrhizal network to fall back
on** while it rebuilds its own nutrient-uptake apparatus, and the apparatus it must rebuild is
concentrated in exactly the surface soil layer that digging and re-planting destroys.

**Cluster roots are seasonal and ephemeral, not permanent.** PROSEA's *Grevillea robusta* monograph states
"Proteoid roots develop seasonally near the growing tips of the young roots; these regions with a
cylindrical mass of finely-divided root hairs are believed to increase the plant's ability to take up water
and nutrients under unfavourable conditions" (https://prosea.prota4u.org/view.aspx?id=3015). The Plants in
Action case study likewise contrasts persistent mats (*B. serrata*) with "ephemeral clusters"
(*B. prionotes*). **Nuance worth keeping in the app:** because clusters are ephemeral and re-formed
seasonally, losing them to transplanting is recoverable — it is not permanent damage — but recovery is on
the plant's seasonal schedule, not the gardener's, which is why establishment is slow.

**But *G. robusta* is NOT a shallow-rooted Proteaceae.** Root-excavation work in Kenyan agroforestry found
*G. robusta* has "a deeply-penetrating root system with few laterals" and "few superficial lateral roots"
(Odhiambo et al. / Smith et al., root distribution studies in *Plant and Soil* and *Agroforestry Systems*;
https://link.springer.com/article/10.1023/A:1004635414462 and
https://www.researchgate.net/publication/229053978_Root_quantity_activity_and_below-ground_competition_in_Grevillea_robusta_agroforestry_systems).
PROSEA independently describes "a strong taproot". A deep taproot with few laterals is the classic profile
of a species that transplants **badly once past the seedling stage** — there is little lateral root mass to
carry the plant while the severed taproot regrows. Forestry practice reflects this: PROSEA and the ICRAF
AgroForestryTree Database specify planting out at only 20–40 cm tall / 6–8 months old, with "shade required
for the first 2–3 weeks after transplanting"
(https://apps.worldagroforestry.org/treedb2/speciesprofile.php?Spid=921;
https://tropical.theferns.info/viewtropical.php?id=Grevillea+robusta).

### Where the "don't disturb the roots" advice actually comes from

The strong "Proteaceae hate root disturbance" advice in circulation is **South African Protea cut-flower
horticulture**, not Grevillea research: e.g. Protea Patch NZ's planting guide ("do not disturb the root
system when planting; just cut off the bag and place in the hole",
https://www.proteapatch.co.nz/plant-care/planting-guide/). Australian native-plant advice is notably
*softer* and internally inconsistent — Bunnings' Australian guide says to "tease out any roots that may be
curling", while other native specialists say to resist teasing and only snip a matted base
(https://www.bunnings.com.au/diy-advice/garden/planting-and-growing/planting-growing-and-pruning-grevilleas).
**Flag: no peer-reviewed study of transplant shock, root regeneration, or root-disturbance tolerance in
Grevillea or Proteaceae was found.** Multiple targeted searches returned only generic transplant-shock
blog content (epicgardening.com, gardeningknowhow.com, plantingguys.com — all **Low**), none of it
Proteaceae-aware. This is a genuine evidence gap, and the app should not imply research backing it lacks.

### The drainage claim, which *is* well supported

Every specialist source converges: ANPSA states "virtually all species and cultivars perform best in
well-drained soils" (https://anpsa.org.au/genera/grevillea/); PROSEA states "heavy clays and waterlogging
are not tolerated"; APS Victoria recommends building up beds or raised mounds where drainage is poor
(https://apsvic.org.au/growing-australian-native-plants/). This is the strongest, best-sourced piece of
transplant/establishment advice available, and it directly conflicts with the generic transplant-shock
advice to "water heavily and keep soil consistently moist" — for a newly planted Grevillea, generic
heavy-watering advice raises root-rot risk.

### Recommendation

Frame a `transplant_shock` symptom around **(a) whole-plant wilting within days–weeks of planting with no
leaf spots and no soil smell**, and give care advice that is Proteaceae-specific rather than generic: plant
into a raised mound, soak the root ball before planting so it is not hydrophobic, disturb the root ball
minimally, shade for 2–3 weeks, water deeply but let the surface dry between waterings, and add **no**
fertiliser at planting. Do **not** claim research shows Grevillea is unusually root-disturbance-sensitive —
say instead that its surface cluster roots and non-mycorrhizal habit mean it rebuilds its feeding roots
from scratch on a seasonal cycle.

**Confidence: Medium.** The root-physiology mechanisms (surface cluster roots, non-mycorrhizal, ephemeral
clusters, deep taproot with few laterals) are each **High**-confidence primary findings, and the drainage
requirement is **Medium-High** across converging specialist sources. But the specific inference
"therefore Grevillea suffers worse transplant shock than generic plants" is **unresearched** — it is a
mechanistically reasonable synthesis, not a sourced claim, and should be worded as such.

---

## 2. Termites on live Grevillea — real, but narrower than generic pest advice implies

### Yes, there is species-specific evidence — three independent strands

**1. Australia (CSIRO).** *Coptotermes acinaciformis* nests "are known to occur in 25 species of
*Eucalyptus* (eucalypts) as well as in *Agathis robusta*, *Araucaria cunninghamii*, *Callitris*,
*Casuarina*, and ***Grevillea robusta* (silky oak)**" — NZ Farm Forestry Association's forest-health page,
sourcing Gay & Calaby's CSIRO termite monograph
(https://www.nzffa.org.nz/farm-forestry-model/the-essentials/forest-health-pests-and-diseases/Pests/australian-termites-in-new-zealand/australian-subterranean-termites-in-new-zealand/australian-subterranean-termites-in-new-zealand/).
This is a direct, named record of a termite nesting in living *Grevillea robusta*.

**2. Mechanism (primary paper).** Greaves, T. (1962). "Studies of foraging galleries and the invasion of
living trees by *Coptotermes acinaciformis* and *C. brunneus* (Isoptera)." *Australian Journal of Zoology*
10(4): 630–651, doi:10.1071/ZO9620630. Invasion of living trees is "through the living bark tissue covering
a root or at the base of the tree trunk", after which "a central 'pipe'" is eaten out and "filled with
'mudgut' material". Colony-*founding* pairs, by contrast, "can only enter through a tree injury". So: a
mature tree is hollowed from the inside, often with no external sign, rather than visibly killed.

**3. Southeast Asia and Africa (PROSEA / ICRAF).** PROSEA: "Attack by termites can be a problem when it is
planted on dry sites in Africa", and in Malaysia "*Termes gestroi* destroyed experimental trees"
(https://prosea.prota4u.org/view.aspx?id=3015). Farmer-participatory trials in semi-arid Kenya found
farmers rated grevillea and eucalyptus as susceptible to termites, and that "application of neem cake to
seedlings at the beginning of the dry season was as effective as using 'Furadan' in preventing termite
attack" (https://www.tandfonline.com/doi/abs/10.1080/14728028.2001.9752368;
https://www.cifor-icraf.org/knowledge/publication/31924/).

### Two important caveats to get right for Thailand

**The old Malaysian "*Termes gestroi*" record needs care.** Modern taxonomy (Kirton & Brown 2003,
*Sociobiology*, https://centaur.reading.ac.uk/8789/) resolved a long-standing mix-up among
*C. gestroi* / *C. havilandi* / *C. travians* in Peninsular Malaysia. The 2024 morphological revision is
explicit about which species does what: Wikantyoso, B., Fajar, A., Tarmadi, D., Himmi, S.K. & Yusuf, S.
(2024), *Journal of Economic Entomology* 117(5): 2019–2029, describes "*C. curvignathus* as the forest
dweller while clarifying *C. gestroi* as the common urban dweller in Indonesia", and notes "the control of
*C. curvignathus* populations as **living tree termite pests** has been carried out since the early 20th
century" (https://academic.oup.com/jee/article/117/5/2019/7712464). **The living-tree pest in mainland SE
Asia including Thailand is *Coptotermes curvignathus* (รubber termite / ปลวกยาง), not *C. gestroi*.**
*C. curvignathus* is recorded from Thailand through Indochina and is a known killer of rubber, oil palm and
pine plantations (CABI Compendium, https://www.cabidigitallibrary.org/doi/full/10.1079/cabicompendium.15282).

**EPPO does not list any termite on *G. robusta*.** The EPPO Global Database host record for GRERO
(https://gd.eppo.int/taxon/GRERO/pests) lists whiteflies, borers, mealybugs, thrips and two fungi — but no
termites. So termites are a *real but regionally-conditional* problem, not a headline pest of the species.

### Recommendation

A `termites` symptom is **justified and sourceable** for a Thai audience, but should be framed narrowly:
mud tubes / mud packing at the trunk base and roots, hollow-sounding or pipe-hollowed trunk, and highest
risk on **newly planted seedlings on dry sites** and on **already-stressed or wounded trees** — not as a
primary cause of a healthy watered garden tree declining. Name *Coptotermes curvignathus* rather than
*C. gestroi* for the Thai context.

**Confidence: Medium-High.** Greaves 1962 and the 2024 JEE revision are **High**; the specific
*G. robusta* × *C. acinaciformis* nesting record is **High** but Australian, not Thai; the SE Asian
*G. robusta* link runs through PROSEA's citation of a pre-1970s Malaysian record whose species name is now
taxonomically suspect, which is why the overall rating is not High. Generic Thai/garden-blog termite advice
that treats termites as a routine Grevillea pest is **not** corroborated by EPPO's host record — flag it.

---

## 3. Natural pre-flowering leaf drop — well supported for *G. robusta*, weak for shrub hybrids

### The species-level fact

Three independent institutional sources say *G. robusta* sheds leaves seasonally, and specifically
**before/around flowering**:

- **PROSEA** (Plant Resources of South-East Asia — the most regionally relevant source for Thailand): the
  tree is "semi-deciduous, shedding most of its leaves in the dry spring" in its native range, with
  "substantial leaf fall" in the dry season in tropical environments
  (https://prosea.prota4u.org/view.aspx?id=3015).
- **ICRAF AgroForestryTree Database**: "In its natural range, the species is semi-deciduous, shedding most
  of its leaves in the dry season, and can stand up to 6 months of drought"
  (https://apps.worldagroforestry.org/treedb2/speciesprofile.php?Spid=921).
- **Wikipedia's botanical summary**, citing Makinson's *Flora of Australia* treatment and the Royal Botanic
  Garden Sydney: "Many of the leaves are lost before flowering", with flowering September–November
  (https://en.wikipedia.org/wiki/Grevillea_robusta).

The timing lines up: flowering is Sept–Nov (PlantNET, Royal Botanic Garden Sydney, Makinson's treatment,
https://plantnet.rbgsyd.nsw.gov.au/cgi-bin/NSWfl.pl?page=nswfl&lvl=sp&name=Grevillea~robusta) and the
shedding is in the "dry spring" immediately preceding it. **Caveat, and it matters for Thailand:** PROSEA
notes that at equatorial latitudes "flowering is sporadic throughout the year, or absent as in Jakarta", so
in lowland Thailand the leaf-drop/flowering coupling will be looser and driven mainly by the dry season
(roughly Feb–Apr) rather than by a tidy pre-flowering trigger.

**Contradiction to flag:** Useful Tropical Plants and the Kenyan agroforestry litterfall literature both
describe *G. robusta* as "evergreen"
(https://tropical.theferns.info/viewtropical.php?id=Grevillea+robusta). This is not really a conflict — it
is brevideciduous/semi-deciduous behaviour that expresses fully only where there is a real dry season, and
reads as evergreen where there is not. The app should say "sheds heavily in the dry season" rather than
"deciduous".

### The physiological reason it is not a disease

Proteaceae are extreme nutrient recyclers, which is exactly why old-leaf shedding is normal and healthy.
Denton et al. (2007), *Plant, Cell & Environment*, "Banksia species (Proteaceae) from severely
phosphorus-impoverished soils exhibit extreme efficiency in the use and re-mobilization of phosphorus"
(https://onlinelibrary.wiley.com/doi/full/10.1111/j.1365-3040.2007.01733.x), and Shane et al. (2014),
*Journal of Experimental Botany* 65(20): 6097, which measured "highly efficient phosphorus remobilization
(~85%) from senescing leaves and proteoid roots of *Hakea prostrata*"
(https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4203141/). Shedding old leaves after stripping ~85% of their
phosphorus is the plant's *strategy*, not a symptom. Note the corollary: this resorption happens mainly in
leaves ≥2 years old, i.e. **the oldest, innermost leaves** — a useful diagnostic cue.

**Flag: the shrub-Grevillea version of this claim is only forum-sourced.** The frequently repeated line
that healthy garden grevilleas "drop a lot of old leaves a couple of times a year, even while flowering"
traces to Whirlpool Forums (https://forums.whirlpool.net.au/thread/36pjz2v3) — **Low**. It is physiologically
plausible given the resorption literature, but it is not a sourced claim for *G. banksii* or hybrids.

### Recommendation

Add a `natural_leaf_drop` (ใบร่วงตามฤดูกาล) symptom, framed as: **old/inner leaves yellow and drop in the
dry season or in the run-up to flowering, no spots, no black tips, new growth still healthy, canopy refills
after the flush** — explicitly the "no treatment needed, this is normal" outcome. Distinguish it from the
existing `post_bloom_yellowing` by timing and leaf position: `natural_leaf_drop` = before/during dry
season & flowering, oldest inner leaves; `post_bloom_yellowing` = after the flowering flush finishes.

**Confidence: High for *G. robusta*** (three institutional sources plus a coherent physiological mechanism
from two primary papers). **Low-Medium if extended to *G. banksii* and shrub hybrids** — say so in the
copy, or scope the symptom to the tree form.

---

## 4. `nutrient_deficiency` — SPLIT, don't expand

### The current symptom already conflates two different things

`scripts/seed-sheet.mjs` currently routes to `nutrient_deficiency` from the choice
**"เหลืองทั้งใบ เส้นใบเขียว/ซีดทั่วต้น โตช้า"** — which packages *interveinal chlorosis with green veins*
and *uniform pallor* into one option, then answers both with "use low-phosphorus fertiliser". Those are
different disorders with different, in places opposite, treatments.

### The research says interveinal chlorosis in Proteaceae is an iron problem with two distinct causes

**Cause A — phosphorus, not lack of nutrients. This is the finding that most changes the framing.**
Handreck, K.A. (1991), "Interactions Between Iron and Phosphorus in the Nutrition of *Banksia ericifolia*
L.f. var. *ericifolia* (Proteaceae) in Soil-Less Potting Media", *Australian Journal of Botany* 39(4):
373–384 (https://www.publish.csiro.au/BT/BT9910373). Key results: **"Fe deficiency was the dominant visual
effect on shoots; its severity increased as P supply increased"**, and "high P additions reduced
accumulation of Fe into leaves". Classic P-toxicity symptoms — death of the oldest leaves — appeared only
at the *highest* P with low Fe. **Implication: in a Proteaceae, iron-deficiency chlorosis is the early
warning sign of phosphorus excess; visible leaf death is the late sign.** The Purdue/ASHS Proteaceae floral
crops review restates this from Handreck: "banksias tend to be intolerant to high levels of phosphorus
which interfere with iron uptake" (https://hort.purdue.edu/newcrop/proceedings1999/v4-410.html).

**Cause B — alkaline soil / hard water.** Most Proteaceae are calcifuge, restricted to old, acidic,
P-impoverished soils. Kotula, L., Clode, P.L., Ranathunge, K. & Lambers, H. (2021), "Role of roots in
adaptation of soil-indifferent Proteaceae to calcareous soils in south-western Australia", *Journal of
Experimental Botany* 72(4): 1490–1505 (https://academic.oup.com/jxb/article/72/4/1490/5973471), notes
"calcareous soils are typically alkaline, low in phosphorus (P) and several micronutrients (iron, zinc,
manganese, and copper)", and that in calcareous soil "all species showed root growth inhibition,
micronutrient deficiency, Ca-enhanced P toxicity, and negative impacts on physiology", with calcifuge
species more sensitive than soil-indifferent ones. This complements the project's existing
`phosphorus_toxicity` source (PubMed 33665808, "Phosphorus toxicity, not deficiency, explains the calcifuge
habit of phosphorus-efficient Proteaceae"). For *G. robusta* specifically, PROSEA gives a tolerance of pH
4.5–8 and both PROSEA and ICRAF note "on acid soils, symptoms of boron deficiency and manganese toxicity
have been observed" — i.e. this species is comparatively pH-flexible, but "dislikes limey soils" is
consistently reported.

**Specialist horticulture agrees and adds the diagnostic detail.** Yuruga Nursery (Queensland native-plant
nursery): "Banksias are particularly prone to iron deficiency, and benefit from an application of iron
chelates"; natives "require an acid (i.e. low) pH"; never add "dolomite or lime to your soil since these
raise the soil pH" (https://yuruga.com.au/yuruga-info-sheets/correcting-yellowing/). ABC Gardening
Australia (Sophie Thomson) gives the symptom picture and the causes: "yellow leaves, but darker green
veins" on **new growth**, caused by alkaline soil, alkaline water, or alkaline mulch such as spent mushroom
compost; treat with iron chelate short-term and agricultural sulphur long-term
(https://www.abc.net.au/gardening/how-to/correcting-iron-deficiency/9432148).

### The decisive diagnostic distinction

| Pattern | Most likely cause | Action |
|---|---|---|
| Interveinal yellow, **green veins, NEW leaves first** | Iron — from high pH/hard water, or from excess P blocking Fe uptake | Iron chelate + acidify; **stop all fertiliser**, check for lime/mushroom compost/concrete run-off |
| Interveinal yellow, **OLD leaves first** | Magnesium (typically sandy soil) | Epsom salts |
| **Uniform** pale yellow, whole plant, slow growth, older leaves worst | Nitrogen / general deficiency | Low-P native fertiliser |
| Oldest leaves **dying/burnt**, often after fertilising | Phosphorus toxicity (existing symptom) | Flush, no fertiliser |

CompleteGrow — a source the project already uses — states the same split: "New leaves turn yellow with
green veins, common in alkaline soils" (iron) vs "Older leaves yellow between veins, often in sandy soils"
(magnesium) (https://completegrow.com.au/garden-plant-care-home/grevillea-problems/). **Medium-High.**

### Recommendation

**SPLIT.** Keep `nutrient_deficiency` for uniform pallor + slow growth (nitrogen/general, answer = low-P
native fertiliser), and add a new `iron_chlorosis` symptom for interveinal yellowing with green veins on
new growth. Critically, the new symptom's advice must **not** be "fertilise more" — the Handreck result
means iron chlorosis in a Proteaceae is often *caused by* fertiliser, so the correct advice is iron chelate
+ lower pH + check water/mulch/lime + stop feeding, and it should cross-link to `phosphorus_toxicity` as
the same underlying problem one stage further along. Expanding the existing symptom instead would force one
care card to carry two contradictory instructions ("feed it" vs "stop feeding it").

**Confidence: High.** Handreck 1991 (*Australian Journal of Botany*) and Kotula et al. 2021 (*JXB*) are both
primary, both Proteaceae-specific, and both point the same way; the specialist nursery and ABC sources are
**Medium-High** and consistent with them. The only **Low**-confidence element is the exact pH threshold to
quote for *G. robusta* — PROSEA's 4.5–8 range suggests this species tolerates higher pH than *Leucadendron*
(which "require an acid soil with a pH not exceeding 5.0"), so avoid quoting Protea-derived pH limits.

---

## 5. Other common problems not among the 14 — five well-sourced candidates

Ordered by how well-sourced and how relevant to Thailand they are.

### 5a. Botryosphaeriaceae stem canker and dieback — the strongest new candidate

**Primary source:** Roux, J. et al. (2007), "First Report of Canker and Dieback Disease of *Grevillea
robusta* in East Africa Caused by *Botryosphaeria* spp.", *Plant Disease* 91(6): 773
(https://apsjournals.apsnet.org/doi/10.1094/PDIS-91-6-0773B; PubMed 30780508). Also Njuguna, J., "Stem
Canker and Dieback Disease on *Grevillea robusta*", SLU (https://pub.epsilon.slu.se/2453/3/njuguna_j_110309.pdf).
Symptoms: dieback of shoots and branches, stem lesions and cankers, **yellow-to-red exudates**, clusters of
small deformed leaves, and mortality of saplings and mature trees. Causal agents *Lasiodiplodia theobromae*
and *Neofusicoccum parvum*. First seen Uganda 2001, now widespread across Kenya and Ethiopia — i.e. it is
an emerging disease of smallholder-grown *G. robusta* outside Australia, which is precisely the Thai
situation. *L. theobromae* is pantropical and abundant in Thailand.
**This is distinct from the existing `black_leaf_dieback` symptom** — the diagnostic tell is the trunk/branch
canker with coloured exudate, not blackened foliage. **Confidence: High.**

### 5b. Pink disease (*Erythricium salmonicolor*, syn. *Corticium salmonicolor*)

PROSEA states *G. robusta* "in the lowland humid tropics" is "vulnerable to attack by fungal diseases such
as *Corticium salmonicolor*" (https://prosea.prota4u.org/view.aspx?id=3015). CABI confirms *G. robusta* as a
host and the pathogen as a major tropical branch/stem disease
(https://www.cabidigitallibrary.org/doi/10.1079/cabicompendium.15454;
https://en.wikipedia.org/wiki/Erythricium_salmonicolor). Highly relevant: pink disease (โรคราสีชมพู) is a
well-known and already-familiar disease in Thailand on rubber and durian, so Thai users will recognise the
name. Symptom: pink/salmon fungal crust on branch bark in the wet season, with the branch above dying back.
**Confidence: High** (PROSEA + CABI, both institutional, and *G. robusta* is named explicitly).

### 5c. Ambrosia / shot-hole borers — refine the existing `stem_borer`

EPPO's host record for *G. robusta* (https://gd.eppo.int/taxon/GRERO/pests) lists *Euwallacea fornicatus*
**as a reproductive host** (i.e. the beetle breeds in it, not just probes it), plus *Xylosandrus
crassiusculus*, *Cnestus mutilatus*, *Anoplophora chinensis*, *Megaplatypus mutatus* and *Oemona hirta*.
*E. fornicatus* (polyphagous/tea shot-hole borer) is native to Southeast Asia and present in Thailand.
Separately, *Apate indistincta* was reported on *G. robusta* in Kenya from 1950 and is most active in the
dry season and on dry trees (KEFRI, https://www.kefri.org/assets/questionaire/ipm.pdf).
The symptom picture differs from a single large borer tunnel: **many tiny pinholes with fine white
sawdust/"toothpicks", branch-by-branch wilting**. Suggest either a sub-branch of `stem_borer` or a note in
its care text. **Confidence: High** for the host records (EPPO is first-party institutional); **Medium** for
how common it actually is on Thai garden trees.

### 5d. Grevillea looper (*Oenochroma vinaria*) — already covered, and correctly

Atlas of Living Australia records it as the Grevillea Looper Moth
(https://bie.ala.org.au/species/Grevillea+Looper+Moth), larvae oligophagous on Proteaceae —
*Grevillea*, *Hakea*, *Banksia* — and capable of heavy defoliation. The README already cites ALA for this
under `caterpillars`, so **no new symptom needed**; it is confirmation that the existing entry is sound.
Note that *O. vinaria* is Australian and will not be the actual defoliator in Thailand, so the care advice
(rather than the species name) is what transfers. **Confidence: High** for the identification, **Low** for
its presence in Thailand.

### 5e. Sucking pests feeding the existing `sooty_mold` symptom

EPPO records *Aleurodicus dispersus* (spiralling whitefly) and *Maconellicoccus hirsutus* (pink hibiscus
mealybug) as hosts on *G. robusta*, plus two thrips (*Scirtothrips aurantii*, *Thrips imaginis*). Spiralling
whitefly is established across tropical Asia and causes "premature leaf drop and produces large amounts of
honeydew which serve as a substrate for sooty mould growth" (Pacific Pests & Pathogens fact sheet 025,
Lucid/ACIAR — page returned 403 on direct fetch, content via search index; corroborated by Business
Queensland, https://www.business.qld.gov.au/industries/farms-fishing-forestry/agriculture/biosecurity/plants/priority-pest-disease/spiralling-whitefly).
This is best handled as an addition to the existing `sooty_mold` and `pests` care text — "look under the
leaves for white spiralling wax deposits" — rather than a new symptom. **Confidence: Medium-High.**

### Also considered and rejected

- **Wind/limb breakage** — PROSEA: *G. robusta* "is not resistant to persistent strong winds". Real, but a
  physical event, not a diagnosable symptom. **Medium.**
- **Frost damage** — documented (mature trees to −8 °C, young trees need protection) but irrelevant to
  lowland Thailand.
- **Root suckering** — recorded by ICRAF/Wikipedia as a species trait; a nuisance, not a symptom.
- **Boron deficiency / manganese toxicity on acid soils** — PROSEA and ICRAF both note these on acid soils.
  Sourced and interesting as the mirror-image of the Q4 alkaline case, but too rare and too hard for a
  home user to distinguish visually to justify its own branch. **Medium.**
- **"Cinnamon fungus", Cercospora, Phyllosticta** — repeatedly claimed by generic garden blogs
  (gardenguides.com, ultimatebackyard.com.au, redemptionpermaculture.com, silverstonegardening.com.au).
  **Low, and flagged:** these are exactly the class of source that produced the project's earlier
  *Phytophthora cinnamomi* error. No primary confirmation of *Cercospora* or *Phyllosticta* on *Grevillea*
  was found in this review — treat the existing `leaf_spot` entry's fungal naming as unverified.

### Recommendation

Add **Botryosphaeriaceae canker/dieback** and **pink disease** as new symptoms — both are primary-sourced,
both are specifically documented on *G. robusta*, and both are tropical rather than Australian, which makes
them more likely in Thailand than several of the 14 existing entries. Fold shot-hole borers into
`stem_borer` and spiralling whitefly into `sooty_mold` rather than creating new branches.

**Confidence: High** for 5a and 5b; **Medium-High** for 5c and 5e; the rejected items are named above with
their ratings so nothing is silently discarded.

---

## Summary of recommendations

| # | Question | Recommendation | Confidence |
|---|---|---|---|
| 1 | Transplant shock | Add `transplant_shock`, but frame mechanistically (surface cluster roots, non-mycorrhizal, deep taproot with few laterals) and avoid claiming research shows unusual sensitivity — none exists | Medium |
| 2 | Termites | Add `termites`, scoped to seedlings on dry sites and wounded/stressed trees; name *Coptotermes curvignathus* for Thailand | Medium-High |
| 3 | Natural leaf drop | Add `natural_leaf_drop` for dry-season/pre-flowering shedding of old inner leaves, no spots — a "no treatment needed" outcome | High for *G. robusta* |
| 4 | nutrient_deficiency | **SPLIT** — new `iron_chlorosis` for green-veined new growth (iron chelate + lower pH + stop feeding); keep `nutrient_deficiency` for uniform pallor | High |
| 5 | Other symptoms | Add Botryosphaeriaceae canker/dieback and pink disease; fold shot-hole borers into `stem_borer`, spiralling whitefly into `sooty_mold` | High / Medium-High |

---

## Sources

**Primary research papers**

- Greaves, T. (1962). Studies of foraging galleries and the invasion of living trees by *Coptotermes acinaciformis* and *C. brunneus* (Isoptera). *Australian Journal of Zoology* 10(4): 630–651. https://connectsci.au/zo/article-abstract/10/4/630/4474/Studies-of-foraging-galleries-and-the-invasion-of
- Handreck, K.A. (1991). Interactions Between Iron and Phosphorus in the Nutrition of *Banksia ericifolia* L.f. var. *ericifolia* (Proteaceae) in Soil-Less Potting Media. *Australian Journal of Botany* 39(4): 373–384. https://www.publish.csiro.au/BT/BT9910373
- Kirton, L.G. & Brown, V.K. (2003). The taxonomic status of pest species of *Coptotermes* in Southeast Asia. *Sociobiology*. https://centaur.reading.ac.uk/8789/
- Kotula, L., Clode, P.L., Ranathunge, K. & Lambers, H. (2021). Role of roots in adaptation of soil-indifferent Proteaceae to calcareous soils in south-western Australia. *Journal of Experimental Botany* 72(4): 1490–1505. https://academic.oup.com/jxb/article/72/4/1490/5973471
- Denton, M.D. et al. (2007). *Banksia* species (Proteaceae) from severely phosphorus-impoverished soils exhibit extreme efficiency in the use and re-mobilization of phosphorus. *Plant, Cell & Environment*. https://onlinelibrary.wiley.com/doi/full/10.1111/j.1365-3040.2007.01733.x
- Shane, M.W. et al. (2014). Senescence-inducible cell wall and intracellular purple acid phosphatases: implications for phosphorus remobilization in *Hakea prostrata* (Proteaceae). *Journal of Experimental Botany* 65(20): 6097. https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4203141/
- Roux, J. et al. (2007). First Report of Canker and Dieback Disease of *Grevillea robusta* in East Africa Caused by *Botryosphaeria* spp. *Plant Disease* 91(6): 773. https://apsjournals.apsnet.org/doi/10.1094/PDIS-91-6-0773B — PubMed: https://pubmed.ncbi.nlm.nih.gov/30780508/
- Njuguna, J. Stem Canker and Dieback Disease on *Grevillea robusta* Cunn ex R. Br. SLU. https://pub.epsilon.slu.se/2453/3/njuguna_j_110309.pdf
- Wikantyoso, B. et al. (2024). The morphological diagnosis of 2 economically important subterranean termites in Western Indonesia, *Coptotermes curvignathus* and *Coptotermes gestroi*. *Journal of Economic Entomology* 117(5): 2019–2029. https://academic.oup.com/jee/article/117/5/2019/7712464
- Root distributions in a *Grevillea robusta*–maize agroforestry system in semi-arid Kenya. *Plant and Soil*. https://link.springer.com/article/10.1023/A:1004635414462
- Root quantity, activity and below-ground competition in *Grevillea robusta* agroforestry systems. https://www.researchgate.net/publication/229053978_Root_quantity_activity_and_below-ground_competition_in_Grevillea_robusta_agroforestry_systems
- Farmer-participatory evaluation of *Grevillea robusta* in boundary plantings in semi-arid Kenya. *Forests, Trees and Livelihoods* 11(1). https://www.tandfonline.com/doi/abs/10.1080/14728028.2001.9752368 — https://www.cifor-icraf.org/knowledge/publication/31924/
- Leonhardt, K.W. & Criley, R.A. (1999). Proteaceae Floral Crops: Cultivar Development and Underexploited Uses. Perspectives on New Crops and New Uses, ASHS Press. https://hort.purdue.edu/newcrop/proceedings1999/v4-410.html
- The response of three *Leucadendron* cultivars (Proteaceae) to phosphorus levels. *Scientia Horticulturae*. https://www.sciencedirect.com/science/article/abs/pii/S0304423899001168

**Institutional botanical / forestry / biosecurity databases**

- PROSEA (Plant Resources of South-East Asia) — *Grevillea robusta*. https://prosea.prota4u.org/view.aspx?id=3015
- ICRAF AgroForestryTree Database — *Grevillea robusta*. https://apps.worldagroforestry.org/treedb2/speciesprofile.php?Spid=921 — PDF: https://apps.worldagroforestry.org/treedb/AFTPDFS/Grevillea_robusta.PDF
- PlantNET, Royal Botanic Garden Sydney — *Grevillea robusta* (Makinson). https://plantnet.rbgsyd.nsw.gov.au/cgi-bin/NSWfl.pl?page=nswfl&lvl=sp&name=Grevillea~robusta
- Flora of Australia profile (ALA) — *Grevillea robusta* (Makinson). https://profiles.ala.org.au/opus/foa/profile/Grevillea%20robusta
- EPPO Global Database — pests of *Grevillea robusta* (GRERO). https://gd.eppo.int/taxon/GRERO/pests
- CABI Compendium — *Coptotermes curvignathus*. https://www.cabidigitallibrary.org/doi/full/10.1079/cabicompendium.15282
- CABI Compendium — *Erythricium salmonicolor* (pink disease). https://www.cabidigitallibrary.org/doi/10.1079/cabicompendium.15454
- Atlas of Living Australia — *Oenochroma vinaria* (Grevillea Looper Moth). https://bie.ala.org.au/species/Grevillea+Looper+Moth
- CSIRO — Managing Termites. https://research.csiro.au/infratech/wp-content/uploads/sites/38/2024/12/3013_ManagingTermites_WCAG.pdf
- NZ Farm Forestry Association — Australian subterranean termites (citing Gay & Calaby 1970). https://www.nzffa.org.nz/farm-forestry-model/the-essentials/forest-health-pests-and-diseases/Pests/australian-termites-in-new-zealand/australian-subterranean-termites-in-new-zealand/australian-subterranean-termites-in-new-zealand/
- Business Queensland — Spiralling whitefly. https://www.business.qld.gov.au/industries/farms-fishing-forestry/agriculture/biosecurity/plants/priority-pest-disease/spiralling-whitefly
- KEFRI — A review of insect pests and diseases of major forestry species in Kenya. https://www.kefri.org/assets/questionaire/ipm.pdf
- Plants in Action (Australian Society of Plant Scientists) — Case Study 4.1, Cluster (proteoid) roots. https://www.rseco.org/content/case-study-41-cluster-proteoid-roots.html
- Wikipedia — *Grevillea robusta* (used for provenance/phenology, citing Makinson & PlantNET). https://en.wikipedia.org/wiki/Grevillea_robusta
- Wikipedia — *Erythricium salmonicolor*. https://en.wikipedia.org/wiki/Erythricium_salmonicolor
- Wikipedia — Cluster root. https://en.wikipedia.org/wiki/Cluster_root

**Australian native-plant specialist horticulture (Medium-High)**

- ANPSA (Australian Native Plants Society Australia) — *Grevillea*. https://anpsa.org.au/genera/grevillea/
- APS Victoria — Growing Australian Native Plants. https://apsvic.org.au/growing-australian-native-plants/
- Yuruga Nursery — Correcting Yellowing. https://yuruga.com.au/yuruga-info-sheets/correcting-yellowing/
- ABC Gardening Australia (Sophie Thomson) — Correcting Iron Deficiency. https://www.abc.net.au/gardening/how-to/correcting-iron-deficiency/9432148
- CompleteGrow — Grevillea Problems: Yellow Leaves, Dying Plants & Flowering Fixes. https://completegrow.com.au/garden-plant-care-home/grevillea-problems/
- CompleteGrow — How to Care for Grevillea Plants. https://completegrow.com.au/garden-plant-care-home/how-to-care-for-grevillea-plants/
- Bunnings Australia — Grevillea Planting, Growing & Pruning Guide. https://www.bunnings.com.au/diy-advice/garden/planting-and-growing/planting-growing-and-pruning-grevilleas
- Protea Patch NZ — Planting Guide (South African Proteaceae practice). https://www.proteapatch.co.nz/plant-care/planting-guide/
- Useful Tropical Plants — *Grevillea robusta* (compiled from cited references). https://tropical.theferns.info/viewtropical.php?id=Grevillea+robusta

**Sources cited only to be flagged as unreliable (Low)**

- Whirlpool Forums — "Grevillea problem" (source of the "normal leaf drop twice a year" claim). https://forums.whirlpool.net.au/thread/36pjz2v3
- Garden Guides — Diseases Common to Grevillea's (source of unverified *Cercospora*/*Phyllosticta*/"cinnamon fungus" claims). https://www.gardenguides.com/info_8760568_diseases-common-grevilleas/
- Ultimate Backyard — Grevillea Problems, Pests & Diseases. https://ultimatebackyard.com.au/grevillea-problems/
- Redemption Permaculture — 8 Common Problems For Grevillea Plants. https://redemptionpermaculture.com/8-common-problems-for-grevillea-plants-you-should-know-about/
- Epic Gardening / Gardening Know How / Planting Guys — generic transplant-shock articles, no Proteaceae awareness. https://www.epicgardening.com/transplant-shock-perennials/ · https://www.gardeningknowhow.com/plant-problems/environmental/learn-how-to-avoid-and-repair-transplant-shock-in-plants.htm · https://plantingguys.com/troubleshooting/environmental-problems/transplant-shock-recovery-garden-plants/
