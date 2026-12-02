# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.13.1] - 2026-12-02

### Changed

- **deps**: bump dependencies
- **deps-site**: Update astro monorepo (#373)
- **deps-ci**: update dependency @alexanderfortin/semantic-release-keep-a-changelog to ^0.6.3 (#425)
- **deps-ci**: update dependency @alexanderfortin/semantic-release-keep-a-changelog to ^0.6.4 (#447)
- **deps-site**: Update dependency @astrojs/starlight to ^0.43.2 (#397)
- **deps-site**: Update dependency sharp to ^0.35.6 (#443)
- **deps-site**: Update dependency temporal-polyfill to ^1.0.9 (#446)
- **deps-dev**: update dependency vitest to ^5.1.1 (#427)
- **deps-dev**: update dependency vitest to ^5.1.2 (#437)
- **deps**: update pnpm to v12.23.0 (#439)

### Fixed

- **deps**: update dependency temporal-polyfill to ^1.0.9 (#448)

## [2.13.0] - 2026-11-22

### Added

- rank global search with MiniSearch and index existing topics (#415)

### Changed

- **deps-dev**: bump
- **deps-site**: bump deps
- **deps-dev**: bump deps
- **deps-dev**: update pnpm to v12.18.0 (#408)
- **deps**: update pnpm to v12.21.0 (#421)
- **deps-ci**: update semantic-release (#370)

## [2.12.0] - 2026-11-03

### Added

- check versioned npm manifests before assigning Miscellaneous (#403)

## [2.11.0] - 2026-11-02

### Added

- allow listed URLs past the fork rule, add omp-packages (#401)

### Changed

- **deps-site**: Update astro monorepo (#352)
- **deps-dev**: update dependency @alexanderfortin/semantic-release-keep-a-changelog to ^0.5.1 (#365)
- **deps-site**: Update dependency @astrojs/mdx to ^6.0.3 (#327)
- **deps-site**: Update dependency @astrojs/mdx to v8 (#331)
- **deps-site**: Update dependency @astrojs/starlight to ^0.42.5 (#353)
- **deps-site**: Update dependency @astrojs/starlight to ^0.42.6 (#358)
- **deps-site**: Update dependency @astrojs/starlight to ^0.42.7 (#386)
- **deps-dev**: update dependency @types/node to ^25.9.8 (#328)
- **deps-dev**: update dependency @types/node to v26 (#391)
- **deps-site**: Update dependency sharp to ^0.35.5 (#354)
- **deps-dev**: update dependency vitest to ^4.1.11 (#329)
- **deps**: update dependency vitest to ^5.0.3 (#355)
- **deps-dev**: update dependency vitest to ^5.0.5 (#367)
- **deps-dev**: update dependency vitest to v5 (#332)
- **deps-dev**: update npm dev dependencies (#356)
- **deps-dev**: update pnpm to v12.10.1 (#359)
- **deps-dev**: update pnpm to v12.11.2 (#363)
- **deps-dev**: update pnpm to v12.14.0 (#375)
- **deps-dev**: update pnpm to v12.15.0 (#383)
- **deps-dev**: update pnpm to v12.16.1 (#393)
- **deps-ci**: update pnpm to v12.6.0 (#330)
- **deps-dev**: update semantic-release (#360)

## [2.10.0] - 2026-09-25

### Added

- replace Bun with PNPM

## [2.9.0] - 2026-09-24

### Added

- replace Bun with PNPM

## [2.8.1] - 2026-09-17

### Fixed

- **dedup**: keep same-source entries distinct when they share a repository (#307)

## [2.8.0] - 2026-09-06

### Added

- **astro**: revamp landing, add stars and Pi logo

## [2.7.2] - 2026-09-02

### Fixed

- ensure invalid json do not break build

## [2.7.1] - 2026-08-19

### Fixed

- **list**: move pi2.nvim entry from misc to extensions category (#258)

## [2.7.0] - 2026-08-17

### Added

- add luw2007/pi-grill to the directory (#253)

## [2.6.0] - 2026-08-14

### Added

- **list**: add zgs225/pi2.nvim (Neovim frontend for pi) (#248)

## [2.5.7] - 2026-06-18

## [2.5.6] - 2026-06-13

### Fixed

- migrate biome config to 2.5.0 and add SVG titles for a11y (#137)

## [2.5.5] - 2026-06-11

### Fixed

- resolve Astro site build failure when root node_modules is absent (#131)

## [2.5.4] - 2026-06-10

### Fixed

- preserve higher-priority source metadata (#127)

## [2.5.3] - 2026-06-09

### Fixed

- keep validation prompt under action limits (#124)

## [2.5.2] - 2026-06-04

### Changed

- **deps**: bump astro
- remove health metadata system (#109)

### Fixed

- include YT title when filtering

## [2.5.1] - 2026-05-24

### Fixed

- clarify how project works

## [2.5.0] - 2026-05-10

### Added

- refresh existing entry metadata on same-source duplicates (#80)

## [2.4.0] - 2026-05-05

### Added

- **site**: add global shareable search URL (?q= parameter) (#65)

## [2.3.4] - 2026-05-01

### Fixed

- relax filter to allow valid data points

## [2.3.3] - 2026-04-30

### Fixed

- strip HTML tags and decode entities in descriptions and titles (#54)

## [2.3.2] - 2026-04-30

### Fixed

- reclassify misc entries as extensions and blacklist irrelevant ones (#52)

## [2.3.1] - 2026-04-30

### Fixed

- improve blacklisting rules

## [2.3.0] - 2026-04-30

### Added

- add Brave Web Search discovery source (#47)

## [2.2.1] - 2026-04-30

### Fixed

- ensure timestamp match across renders

## [2.2.0] - 2026-04-29

### Added

- add Hacker News source via Algolia API (#44)

## [2.1.1] - 2026-04-28

### Changed

- **deps-dev**: bump @alexanderfortin/semantic-release-keep-a-changelog (#41)
- consolidate source custom logic into sources

### Fixed

- store last update timestamp for consistency between readme and site

## [2.1.0] - 2026-04-27

### Added

- **site**: use query params for shareable category search links (#32)

## [2.0.2] - 2026-04-27

### Fixed

- add normalization for https://youtu.be/ID urls

## [2.0.1] - 2026-04-27

### Changed

- updates

### Fixed

- add url normalization to avoid mismatch when blacklisting

## [2.0.0] - 2026-04-27

### Added

- full rewrite of pipeline and storage (#30)

## [1.2.0] - 2026-04-25

### Added

- improve early reject logic

## [1.1.0] - 2026-04-24

### Added

- add search to categories

## [1.0.16] - 2026-04-24

### Fixed

- add more filtering for non-English entries

## [1.0.15] - 2026-04-24

### Fixed

- add more gates for yt videos

## [1.0.14] - 2026-04-24

### Fixed

- add filter for non-English entries

## [1.0.13] - 2026-04-24

### Fixed

- code cleanups #2

## [1.0.12] - 2026-04-24

### Fixed

- add astro build tests

## [1.0.11] - 2026-04-24

### Fixed

- ensure website is in sync with readme

## [1.0.10] - 2026-04-23

### Fixed

- use same load logic for readme and astro

## [1.0.9] - 2026-04-23

### Fixed

- add auto blacklist into filter, add dedup to pipeline

## [1.0.8] - 2026-04-23

### Fixed

- improve filter logic

## [1.0.7] - 2026-04-23

### Fixed

- improve discovery logic

## [1.0.6] - 2026-04-23

### Fixed

- improve filtering to also blacklist unrelated @types

## [1.0.5] - 2026-04-23

### Fixed

- improve false positive filtering

## [1.0.4] - 2026-04-23

### Changed

- add workaround to shorten title for mobile view (#21)

### Fixed

- filter out oh-my-pi related projects

## [1.0.3] - 2026-04-22

### Fixed

- remove NPM_TOKEN which appears to be useless, add backoff

## [1.0.2] - 2026-04-22

### Fixed

- add NPM_TOKEN to avoid throttling

## [1.0.1] - 2026-04-22

### Fixed

- use proper pagination for discover fetches

## [1.0.0] - 2026-04-22

### Added

- add astro website
- add semantic release flow (#17)

### Changed

- update tagline

### Fixed

- blacklist 442 irrelevant entries from data/ (#12)
- cleanp hero
- decode HTML entities in video titles and fix site title (#4)
- recalculate video health with available signals (#14)
- remove skills category
- replace @types/bun with pinned bun-types to fix typecheck (#6)

[2.13.1]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v2.13.0...v2.13.1
[2.13.0]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v2.12.0...v2.13.0
[2.12.0]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v2.11.0...v2.12.0
[2.11.0]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v2.10.0...v2.11.0
[2.10.0]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v2.9.0...v2.10.0
[2.9.0]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v2.8.1...v2.9.0
[2.8.1]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v2.8.0...v2.8.1
[2.8.0]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v2.7.2...v2.8.0
[2.7.2]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v2.7.1...v2.7.2
[2.7.1]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v2.7.0...v2.7.1
[2.7.0]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v2.6.0...v2.7.0
[2.6.0]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v2.5.7...v2.6.0
[2.5.7]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v2.5.6...v2.5.7
[2.5.6]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v2.5.5...v2.5.6
[2.5.5]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v2.5.4...v2.5.5
[2.5.4]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v2.5.3...v2.5.4
[2.5.3]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v2.5.2...v2.5.3
[2.5.2]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v2.5.1...v2.5.2
[2.5.1]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v2.5.0...v2.5.1
[2.5.0]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v2.4.0...v2.5.0
[2.4.0]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v2.3.4...v2.4.0
[2.3.4]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v2.3.3...v2.3.4
[2.3.3]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v2.3.2...v2.3.3
[2.3.2]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v2.3.1...v2.3.2
[2.3.1]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v2.3.0...v2.3.1
[2.3.0]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v2.2.1...v2.3.0
[2.2.1]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v2.2.0...v2.2.1
[2.2.0]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v2.1.1...v2.2.0
[2.1.1]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v2.1.0...v2.1.1
[2.1.0]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v2.0.2...v2.1.0
[2.0.2]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v2.0.1...v2.0.2
[2.0.1]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v2.0.0...v2.0.1
[2.0.0]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v1.2.0...v2.0.0
[1.2.0]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v1.0.16...v1.1.0
[1.0.16]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v1.0.15...v1.0.16
[1.0.15]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v1.0.14...v1.0.15
[1.0.14]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v1.0.13...v1.0.14
[1.0.13]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v1.0.12...v1.0.13
[1.0.12]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v1.0.11...v1.0.12
[1.0.11]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v1.0.10...v1.0.11
[1.0.10]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v1.0.9...v1.0.10
[1.0.9]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v1.0.8...v1.0.9
[1.0.8]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v1.0.7...v1.0.8
[1.0.7]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v1.0.6...v1.0.7
[1.0.6]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v1.0.5...v1.0.6
[1.0.5]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v1.0.4...v1.0.5
[1.0.4]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v1.0.3...v1.0.4
[1.0.3]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v1.0.2...v1.0.3
[1.0.2]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/shaftoe/awesome-pi-coding-agent/compare/v1.0.0...v1.0.1
