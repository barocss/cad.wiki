# #1035 — 저장 입력 인증 준비

이 단계는 기존 파괴 실험의 저장 입력 인증이다. 새 World 구현·수치·화면 결과가 아니다. #828의 실제 채택과 #1035의 입력/coverage/work/error/source 계약 고정이 여전히 구현 시작 조건이다. 첫60-step state를 새 constructor config로 이미 실행했다고 표시하지 않는다.

# #1035 saved input authentication

**Result: saved inputs authenticated. No new numerical readiness or GO claim.**

The immutable #828 native `a099dbe13418e370962211ef35442be371c77ccd` contains actual `60-before` and `60-after` samples. This task read and decoded saved bytes only. It did not create or step a World, run a model/reference, recompute physical metrics, import a producer, build, change a repository or write remotely.

[Full authentication manifest](Physics-Box-Impact-Saved-Input-Manifest): 58,995 bytes; SHA256 `c749cc77540d3966f6218a6516cfd5b1ee01f385d42042fabc11edbf9a7b92ee`.

## Immutable artifact identities

All paths are under `examples/physics-fracture-spike/evidence/` at the native above. Git blob hashes were independently recomputed from the exact byte length, Git blob header and bytes.

| File | Bytes | Git blob OID | SHA256 |
|---|---:|---|---|
| clean.json |477951|c956e650d9fdbe55267e33b435a358ebd0eeb1e7|9e6c8ffb12c4da48bd43a33ec31abd04ec3152f9be12ac2591a11e751150feff|
| fixture.json |61913|0224353b779dae75416cecc0c848ccca78a9c7d4|31b61a288ed17aae2460c5260ce0e8130bcc942f178f4bb370dc20576885e3d2|
| receipt.json |421|9d1963dddb1ecf78b5c8400839cb26064c67ff36|b9b4df1657c2720adda40b5dccb74e288bb4b7c1c739dee4b804fa3ceb289918|

Receipt names clean.json, clean source `aa4e45ac48f5d125284b8a8783a77e76524b3767`, parent `397ac1e591375d8b5ce67ffc859bebcbd98db409`, ordinary public source mode, numericalGO:false and viewerTested:false. Clean report agrees. Harness ok:true remains completion of the old campaign, not numerical GO.

## Actual saved step60 data

Pointers below are relative to clean.json.

| Sample | Exact pointer | Saved clock | Bodies | Raw13 byte authentication |
|---|---|---|---|---|
|60-before|`/flow/first/snapshots/1`|absolute60/time.5; local60/time.5; offset0; intact|intact,floor|208 bytes; historical array SHA0c97178a… matches|
|60-after|`/flow/first/snapshots/2`|absolute60/time.5; local0/time0; offset60; fragments|fragment_0..7,floor|936 bytes; historical array SHAf9f380b9… matches|

Both complete snapshot hashes also match the stored fullSha256. Authentication retained original JSON numeric tokens and property order, removed label/arraySha256/fullSha256, then hashed the original compact snapshot representation. Raw13 hash encoding is submitted body order, position3/velocity3/orientation4/angularVelocity3, Float64LE. No standalone binary/hex stream or negative-zero witness exists in the selected evidence; these saved numeric fields reproduce their recorded array hashes. This is a byte check, not a new physical result.

Both world objects have exactly stepIndex/timeSeconds/bodies/contacts/events/joints/ccdHits/pairStats. Contacts/events/joints/ccdHits are empty. Source has whole plus eight authored fragments; lineage has eight records. Exact body keys, all saved values and full hashes are in the manifest.

Copied actual seed values:

- whole before60: p `[0,0.2533124999999998,0]`, v `[0,-4.905000000000005,0]`, q `[0,0,0,1]`, omega `[0,0,0]`.
- fragment_0 after60: p `[-.05,.20331249999999979,-.05]`, v `[-.2,-5.105000000000005,-.2]`, same saved q/omega.

## Config and lineage boundary

`/flow/first/admittedConfigs` has exactly two constructors:

1. index0: original absolute0 intact+floor config. It equals fixture.intactConfig. It is **not** a saved constructor seeded at60. The actual before60 state is separately available; a future frozen host mapping must combine its raw state with original metadata.
2. index1: actual absolute60/local0 release constructor, eight fragments+floor. Its explicit p/v/q/omega fields match the saved after60 body fields. It is **not** an executed two-body single-fragment constructor.

Both configs have fixedStepSeconds/gravityMps2/broadPhase/bodies. Body IDs and every original config field are recorded in the manifest. Saved floor constructor values are equal across both configs. The complete release event matches the after60 snapshot event; its clock says priorLocal60/newLocal0/offset60.

Embedded fixture equals standalone fixture, including its compact saved representation. Saved parameterJson hashes to `ed0f224c60c41000fb7a4e149a00a6f8640680e0b082eccda94f5a74eda975e2`. Saved sourceRevisionInput hashes to `f01a5d36c8c26da3915afeda81ed65a12d79e5b50c42957838ddfb4619e81e34` and contains the exact parameter string plus ordered nine CAD source strings. All nine source string hashes match. Each saved record has six distinct Surface IDs/sourceVersion2. Eight lineage entries match fragment order, parent revision, source hash and IDs. nativeParentFaceCorrespondence remains false. No CAD recompilation or geometric certification ran.

## Five existing #1035 proposals — input pointers only

[Existing Issue #1035](https://github.com/barocss/barocss/issues/1035) defines these proposals. They are not newly selected models or executed cases.

| Original proposal ordinal | Identity | Saved state / metadata authority |
|---|---|---|
|1|Whole0.2m box, default contacts|`/flow/first/snapshots/1/world/bodies/0` + `/flow/first/admittedConfigs/0/bodies/0`; floor `/flow/first/admittedConfigs/0/bodies/1`|
|2|Same whole seed, existing persistent-box-v1|same original pointers; persistent admission/outcome unmeasured|
|3|Single0.1m fragment_0, default contacts|`/flow/first/snapshots/2/world/bodies/0` + `/flow/first/admittedConfigs/1/bodies/0`; floor `/flow/first/admittedConfigs/1/bodies/8`|
|4|Same fragment seed, existing persistent-box-v1|same original pointers; persistent admission/outcome unmeasured|
|5|Same fragment/default, explicitly alternate10m floor halfwidth|same original seed/floor pointers; alternate floor config/trajectory not saved|

There are no actual #1035 case configs/trajectories in these selected #828 artifacts. No seed, mass, velocity, coefficient or gate was derived or changed here. Immutable fixture.mjs/release-host.mjs/entry.mjs/metrics.mjs/CONTRACT.md blob/byte/hash pointers are listed in the manifest for subsequent source-contract selection; none was executed.

Exact #828 Integration adoption and the owner-frozen #1035 diagnostic contract remain the published start conditions. The old negative trajectory is preserved. This authentication supports that preparation only.
