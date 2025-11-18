# Tasks: 订单管理系统

**Input**: Design documents from `/specs/001-order-management/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: The examples below include test tasks. Tests are OPTIONAL - only include them if explicitly requested in the feature specification.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root
- **Web app**: `backend/src/`, `frontend/src/`
- **Mobile**: `api/src/`, `ios/src/` or `android/src/`
- Paths shown below assume single project - adjust based on plan.md structure

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Create wechat mini-program project structure following plan.md specifications in root directory
- [X] T002 [P] Setup cloud development environment with database collections and security rules
- [X] T003 [P] Configure basic styling and component structure following wechat UI guidelines in styles/ directory

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

Examples of foundational tasks (adjust based on your project):

- [X] T004 [P] Create User entity model in cloud database following data-model.md specification
- [X] T004a Establish Chinese documentation standards and code commenting requirements per constitution principle
- [X] T005 [P] Create Product entity model in cloud database following data-model.md specification
- [X] T006 [P] Create Order entity model in cloud database following data-model.md specification
- [X] T007 [P] Create LogisticsInfo entity model in cloud database following data-model.md specification
- [X] T008 [P] Create PaymentRecord entity model in cloud database following data-model.md specification
- [X] T009 [P] Implement user authentication system using wechat login/oauth in cloudfunctions/login/index.js
- [X] T010 [P] Set up role-based access control (RBAC) middleware for user, salesperson, factory permissions
- [X] T011 Create basic wechat components (header, footer, navigation) in components/ directory
- [X] T012 Implement error handling and logging infrastructure for cloud functions
- [X] T013 Configure environment variables and settings in config/ directory
- [X] T014 [P] Implement data encryption for sensitive user information per constitution principle in cloud database and local storage

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - 用户浏览产品并下单 (Priority: P1) 🎯 MVP

**Goal**: Enable users to browse products, select items and place orders with deposit payment

**Independent Test**: User can complete the full flow from product browsing to deposit payment and view order status

### Tests for User Story 1 (OPTIONAL) ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T014 [P] [US1] Contract test for product listing in contracts/api-contract.md
- [ ] T015 [P] [US1] Integration test for order placement and payment flow

### Implementation for User Story 1

- [X] T016 [US1] Create product listing page in pages/index/index.wxml/js/json
- [X] T017 [US1] Create product detail page in pages/product/detail.wxml/js/json
- [X] T018 [US1] Implement order creation cloud function in cloudfunctions/placeOrder/index.js
- [X] T019 [US1] Create order creation form in pages/order/create.wxml/js/json
- [X] T020 [US1] Create order detail page for customers in pages/order/detail.wxml/js/json
- [X] T021 [US1] Integrate wechat payment for deposit in utils/api.js and cloud function
- [X] T022 [US1] Implement order status tracking functionality

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - 销售人员管理订单 (Priority: P2)

**Goal**: Enable salespeople to view, manage orders and collect final payment

**Independent Test**: Salespeople can independently view and manage assigned orders

### Tests for User Story 2 (OPTIONAL) ⚠️

- [ ] T023 [P] [US2] Contract test for salesperson order access in contracts/api-contract.md
- [ ] T024 [P] [US2] Integration test for order status tracking and notification

### Implementation for User Story 2

- [X] T025 [P] [US2] Add salesperson-specific order listing page in pages/order/list.wxml/js/json
- [X] T026 [US2] Enhance order detail page with salesperson view in pages/order/detail.wxml/js/json
- [X] T027 [US2] Implement order status update functionality in cloudfunctions/updateOrderStatus/index.js
- [X] T028 [US2] Create payment collection notification system in cloudfunctions/notifySales/index.js
- [X] T029 [US2] Integrate logistics query and arrival notifications in cloudfunctions/queryLogistics/index.js

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - 工厂处理订单 (Priority: P3)

**Goal**: Enable factory to view orders and update shipping status

**Independent Test**: Factory can independently view and process orders, then update status to shipped

### Tests for User Story 3 (OPTIONAL) ⚠️

- [ ] T030 [P] [US3] Contract test for factory order access in contracts/api-contract.md
- [ ] T031 [P] [US3] Integration test for order fulfillment and shipping

### Implementation for User Story 3

- [X] T032 [P] [US3] Create factory order listing page in pages/order/list-factory.wxml/js/json
- [X] T033 [US3] Implement basic factory order processing interface in pages/order/detail.wxml/js/json for viewing and acknowledging orders
- [X] T033a [US3] Implement advanced factory features for order processing: status updates, production tracking, and "生产失败" marking in the same pages/order/detail.wxml/js/json file
- [X] T034 [US3] Implement shipping information addition in cloudfunctions/addLogisticsInfo/index.js
- [X] T035 [US3] Integrate logistics provider API for tracking updates in cloudfunctions/queryLogistics/index.js

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: Cross-cutting Features

**Purpose**: Features that span multiple user stories

- [X] T036 [P] Complete notification system for status updates in cloudfunctions/notifySales/index.js
- [X] T036a [US3] Implement "生产失败" order handling functionality per spec clarification
- [X] T037 [P] Complete payment processing (deposit and balance) in cloudfunctions/placeOrder/index.js
- [X] T038 [P] Complete logistics tracking integration in cloudfunctions/queryLogistics/index.js
- [X] T039 [P] Implement order status transition validation in cloudfunctions/updateOrderStatus/index.js
- [X] T040 [P] Finalize cloud database security rules implementation with RBAC
- [X] T041 [P] Implement operation logging system with detailed records per FR-039: operator ID, operation type, target ID, operation data, timestamp, and IP address in cloudfunctions/operationLog/index.js
- [X] T042a [P] Implement daily incremental backup and weekly full backup strategy per FR-018

---

## Phase 7: Data Migration and Seeding

- [X] T042 Create data seeding script for initial products in scripts/seed-products.js
- [X] T043 Set up default user roles and permissions in cloud database
- [X] T044 Create sample orders for testing in scripts/seed-orders.js

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [X] T045 [P] Documentation updates in docs/README.md
- [ ] T046 Code cleanup and refactoring across all components
- [ ] T047 Performance optimization across all stories
- [ ] T048 [P] Additional unit tests (if requested) in tests/unit/
- [ ] T049 Security hardening review
- [X] T050 Run quickstart.md validation in specs/001-order-management/quickstart.md
- [ ] T051 [P] Establish code review process, naming conventions, and code quality metrics per "代码可读性第一" constitution principle; implement ESLint configuration with Chinese annotation requirements

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Cross-cutting Features**: Can run in parallel with user stories, but needs foundational elements
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - May integrate with US1 but should be independently testable
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - May integrate with US1/US2 but should be independently testable

### Within Each User Story

- Tests (if included) MUST be written and FAIL before implementation
- Models before services
- Services before endpoints
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- All tests for a user story marked [P] can run in parallel
- Models within a story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch all tests for User Story 1 together (if tests requested):
Task: "Contract test for product listing in contracts/api-contract.md"
Task: "Integration test for order placement and payment flow"

# Launch all models for User Story 1 together:
Task: "Create Product entity model in cloud database following data-model.md"
Task: "Create Order entity model in cloud database following data-model.md"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify tests fail before implementing
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence