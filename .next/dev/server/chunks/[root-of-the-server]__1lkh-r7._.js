module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/shared/schema.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "departments",
    ()=>departments,
    "insertDeadlineSchema",
    ()=>insertDeadlineSchema,
    "insertDepartmentSchema",
    ()=>insertDepartmentSchema,
    "insertSubmissionSchema",
    ()=>insertSubmissionSchema,
    "planningDeadlines",
    ()=>planningDeadlines,
    "submissions",
    ()=>submissions
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sql/sql.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$table$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/pg-core/table.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/pg-core/columns/text.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$varchar$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/pg-core/columns/varchar.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$timestamp$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/pg-core/columns/timestamp.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$boolean$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/pg-core/columns/boolean.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$zod$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-zod/index.mjs [app-route] (ecmascript)");
;
;
;
const departments = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$table$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["pgTable"])("departments", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$varchar$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["varchar"])("id").primaryKey().default(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sql"]`gen_random_uuid()`),
    name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["text"])("name").notNull().unique(),
    division: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["text"])("division").notNull()
});
const insertDepartmentSchema = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$zod$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createInsertSchema"])(departments).omit({
    id: true
});
const submissions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$table$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["pgTable"])("submissions", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$varchar$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["varchar"])("id").primaryKey().default(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sql"]`gen_random_uuid()`),
    departmentId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$varchar$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["varchar"])("department_id").notNull(),
    activity: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["text"])("activity").notNull(),
    deliveryDate: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["text"])("delivery_date").notNull(),
    workType: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["text"])("work_type").notNull(),
    scope: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["text"])("scope").notNull(),
    functionsRequired: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["text"])("functions_required").array().notNull(),
    status: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["text"])("status").notNull(),
    approvalStatus: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["text"])("approval_status").notNull().default("approved"),
    adminNotes: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["text"])("admin_notes"),
    emailDetails: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["text"])("email_details"),
    webDetails: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["text"])("web_details"),
    studioDetails: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["text"])("studio_details"),
    startDate: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["text"])("start_date"),
    endDate: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["text"])("end_date"),
    generalNotes: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["text"])("general_notes"),
    submittedBy: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["text"])("submitted_by"),
    createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$timestamp$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["timestamp"])("created_at").defaultNow().notNull(),
    updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$timestamp$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["timestamp"])("updated_at").defaultNow().notNull()
});
const insertSubmissionSchema = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$zod$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createInsertSchema"])(submissions).omit({
    id: true,
    createdAt: true,
    updatedAt: true
});
const planningDeadlines = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$table$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["pgTable"])("planning_deadlines", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$varchar$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["varchar"])("id").primaryKey().default(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sql"]`gen_random_uuid()`),
    quarter: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["text"])("quarter").notNull(),
    financialYear: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["text"])("financial_year").notNull(),
    deadlineDate: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$timestamp$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["timestamp"])("deadline_date").notNull(),
    description: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["text"])("description"),
    isActive: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$boolean$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["boolean"])("is_active").notNull().default(true),
    createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$pg$2d$core$2f$columns$2f$timestamp$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["timestamp"])("created_at").defaultNow().notNull()
});
const insertDeadlineSchema = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$zod$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createInsertSchema"])(planningDeadlines).omit({
    id: true,
    createdAt: true
});
}),
"[project]/server/db.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "db",
    ()=>db
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$node$2d$postgres$2f$driver$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/node-postgres/driver.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__ = __turbopack_context__.i("[externals]/pg [external] (pg, esm_import, [project]/node_modules/pg)");
var __TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/shared/schema.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$node$2d$postgres$2f$driver$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$node$2d$postgres$2f$driver$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
const pool = new __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__["default"].Pool({
    connectionString: process.env.DATABASE_URL
});
const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$node$2d$postgres$2f$driver$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["drizzle"])(pool, {
    schema: __TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
});
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/server/storage.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "DatabaseStorage",
    ()=>DatabaseStorage,
    "storage",
    ()=>storage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/shared/schema.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/server/db.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sql/expressions/conditions.js [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$server$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
class DatabaseStorage {
    async getDepartments() {
        return __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["departments"]);
    }
    async getDepartment(id) {
        const [dept] = await __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["departments"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["departments"].id, id));
        return dept;
    }
    async createDepartment(dept) {
        const [created] = await __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].insert(__TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["departments"]).values(dept).returning();
        return created;
    }
    async getSubmissions() {
        return __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["submissions"]);
    }
    async getSubmission(id) {
        const [sub] = await __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["submissions"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["submissions"].id, id));
        return sub;
    }
    async getSubmissionsByDepartment(departmentId) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["submissions"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["submissions"].departmentId, departmentId));
    }
    async createSubmission(sub) {
        const [created] = await __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].insert(__TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["submissions"]).values(sub).returning();
        return created;
    }
    async updateSubmission(id, sub) {
        const [updated] = await __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["submissions"]).set({
            ...sub,
            updatedAt: new Date()
        }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["submissions"].id, id)).returning();
        return updated;
    }
    async deleteSubmission(id) {
        await __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].delete(__TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["submissions"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["submissions"].id, id));
    }
    async getDeadlines() {
        return __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["planningDeadlines"]);
    }
    async getDeadline(id) {
        const [d] = await __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["planningDeadlines"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["planningDeadlines"].id, id));
        return d;
    }
    async getActiveDeadlines() {
        return __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["planningDeadlines"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["planningDeadlines"].isActive, true));
    }
    async createDeadline(deadline) {
        const [created] = await __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].insert(__TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["planningDeadlines"]).values(deadline).returning();
        return created;
    }
    async updateDeadline(id, deadline) {
        const [updated] = await __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["planningDeadlines"]).set(deadline).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["planningDeadlines"].id, id)).returning();
        return updated;
    }
    async deleteDeadline(id) {
        await __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].delete(__TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["planningDeadlines"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["planningDeadlines"].id, id));
    }
}
const storage = new DatabaseStorage();
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/server/seed.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "seedDatabase",
    ()=>seedDatabase
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/server/db.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/shared/schema.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$server$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
const DEPARTMENTS = [
    {
        name: "Brand",
        division: "Engagement"
    },
    {
        name: "CT&LS",
        division: "Engagement"
    },
    {
        name: "EDI",
        division: "People"
    },
    {
        name: "Finance",
        division: "Finance & Resources"
    },
    {
        name: "Fundraising",
        division: "Fundraising"
    },
    {
        name: "Marketing",
        division: "Engagement"
    },
    {
        name: "Patient Information",
        division: "Engagement"
    },
    {
        name: "Patient Services",
        division: "Engagement"
    },
    {
        name: "People Team",
        division: "People"
    },
    {
        name: "PPA",
        division: "Policy & Public Affairs"
    },
    {
        name: "Register Development",
        division: "Engagement"
    },
    {
        name: "Strategy & Planning",
        division: "Strategy"
    },
    {
        name: "Youth & Supporter",
        division: "Engagement"
    }
];
const SEED_SUBMISSIONS = [
    {
        "activity": "Acquisition - Private sites 2026",
        "deliveryDate": "July - November 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Web",
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": "Anthony Nolan main websites - F2F page update",
        "studioDetails": "Copy refreshes and minor creative updates for F2F materials as required. Assets previously developed and updated iteratively.  If a new storyteller is chosen, new concept, copy and design will be needed to delivery the campaign",
        "generalNotes": "July - November 2026",
        "deptName": "Fundraising"
    },
    {
        "activity": "Acquisition - Private sites 2027",
        "deliveryDate": "July - November 2027",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Web",
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": "Anthony Nolan main websites - F2F page update",
        "studioDetails": "Copy refreshes and minor creative updates for F2F materials as required. Assets previously developed and updated iteratively.  If a new storyteller is chosen, new concept, copy and design will be needed to delivery the campaign",
        "generalNotes": "July - November 2027",
        "deptName": "Fundraising"
    },
    {
        "activity": "Acquisition - Weekly Lottery Ads 2027",
        "deliveryDate": "January- February 2027",
        "workType": "BAU",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Depending on results : Copy and design refresh for existing digital assets as well as new assets to be created in accordance with results analysis",
        "generalNotes": "January- February 2027",
        "deptName": "Fundraising"
    },
    {
        "activity": "Acquisition - Payroll Giving 2026",
        "deliveryDate": "Always on",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Web",
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": "Anthony Nolan main websites - F2F page update",
        "studioDetails": "Payroll giving assets - Copy & Design",
        "generalNotes": "Always on",
        "deptName": "Fundraising"
    },
    {
        "activity": "Acquisition - Payroll Giving 2027",
        "deliveryDate": "Always on",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Web",
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": "Anthony Nolan main websites - F2F page update",
        "studioDetails": "Payroll giving assets - Copy & Design",
        "generalNotes": "Always on",
        "deptName": "Fundraising"
    },
    {
        "activity": "Acquisition - Value Exchange 2026",
        "deliveryDate": "Subject to confirmation, but provisional planning for a smokescreen test in May 2026 and product launch in September 2026",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": "Sign ups will fall into automated journey (likely stem cells connection) but happy to be advised on this if relevant. This would be built by the email team",
        "webDetails": "1. Advice required.  2. New product landing page required.  3. Web Team to build.",
        "studioDetails": "Full copy and design support required for launch assets. No prior assets available.  Would want support on product development before the smokescreen test (eg. helping to mockup design of the product - eg. a sticker or pin badge",
        "generalNotes": "Subject to confirmation, but provisional planning for a smokescreen test in May 2026 and product launch in September 2026",
        "deptName": "Fundraising"
    },
    {
        "activity": "Acquisition - Stem Cell Connections 2026",
        "deliveryDate": "Second smokescreen to be launched in Feb 2026 - dependent on results product to be launched in August 2026",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Web",
            "Email"
        ],
        "status": "Tentative",
        "emailDetails": "Sign ups will fall into stem cell connnection journey",
        "webDetails": "1. Advice required about maximising existing webpage 2. Amends to current pafe 3. Web team to build (if changes required)",
        "studioDetails": "Assets are already in development for the smokescreen test. If we can go ahead with the product launch, we can re-use these assets dependent on results. We may need some more variations of the existing assets",
        "generalNotes": "Second smokescreen to be launched in Feb 2026 - dependent on results product to be launched in August 2026",
        "deptName": "Fundraising"
    },
    {
        "activity": "Retention - Cancellation Journey 2026",
        "deliveryDate": "July 2026",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": "1. We have already planned out the email content (but happy to hear any suggestions) 2. Approx 9 emails (2 journeys of 5 emails each, with overlap between the 2 journeys) 3. Automated journey  4. Happy to discuss who builds the journey",
        "webDetails": "We want a new page - this can be a copy of the existing DD sign up page, but with tweaks to the copy to acknowledge that the supporter is reactivating their gift rather than setting up a new one.  Web team to create the new page (but IG team can use CMS access to make the copy changes)",
        "studioDetails": "Email copy requested (as mentioned)",
        "generalNotes": "46204",
        "deptName": "Fundraising"
    },
    {
        "activity": "Retention - Weekly Lottery Welcome Journey 2026",
        "deliveryDate": "Q3 2026",
        "workType": "New",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": "We have an automated email journey in place for supporters who sign up to our weekly lottery. This is currently managed by CFP (our lottery agency), but our aim is to bring this in house.  When we do, we want to give the journey copy a refresh, updating some of the email content to make it as effective as possible.",
        "webDetails": null,
        "studioDetails": "N/a",
        "generalNotes": "Q3 2026",
        "deptName": "Fundraising"
    },
    {
        "activity": "Retention - Spring Impact Mailing 2026",
        "deliveryDate": "March 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": "Email Journey - pre-mailing email and then follow-up email",
        "webDetails": "URLs and QR codes",
        "studioDetails": "Primary Piece, Letter, Outer, BRE Design, Primary Piece, Letter, Email copy",
        "generalNotes": "46082",
        "deptName": "Fundraising"
    },
    {
        "activity": "Retention - Thank-a-thon",
        "deliveryDate": "May 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": "2 emails (with variations) - these will be one-off sends to thank supporters",
        "webDetails": "URLS",
        "studioDetails": null,
        "generalNotes": "46143",
        "deptName": "Fundraising"
    },
    {
        "activity": "Retention - September Mailing 2026",
        "deliveryDate": "September 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": "Email Journey - pre-mailing email and then follow-up email",
        "webDetails": "URLs and QR codes",
        "studioDetails": "Primary Piece, Letter, Outer, BRE Design, Primary Piece, Letter, Email copy",
        "generalNotes": "46266",
        "deptName": "Fundraising"
    },
    {
        "activity": "Retention - Christmas Raffle 2026",
        "deliveryDate": "October 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": "3 email journey - launch, reminder, last chance",
        "webDetails": "Amends to existing page - can use CMS access",
        "studioDetails": "Copy and Design for Letter, Outer, BRE. tickets",
        "generalNotes": "46296",
        "deptName": "Fundraising"
    },
    {
        "activity": "Retention - Virtual Gift testing 2026",
        "deliveryDate": "November 2026",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": "1 or 2 emails with standard variations (eg. regular giver) - this may overlap with the pre-Xmas email campaign so can chat about making these distinct. Email team to build email",
        "webDetails": "New page, URLS",
        "studioDetails": "Email copy and banner design, webpage copy",
        "generalNotes": "46327",
        "deptName": "Fundraising"
    },
    {
        "activity": "Retention - Cash Appeal Xmas Emails 2026",
        "deliveryDate": "November 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": "3 email journey - launch, follow-up, pre Xmas email",
        "webDetails": null,
        "studioDetails": "Email copy for 3 emails and banner design",
        "generalNotes": "46327",
        "deptName": "Fundraising"
    },
    {
        "activity": "Retention - Spring Impact Mailing 2027",
        "deliveryDate": "March 2027",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": "Email Journey - pre-mailing email and then follow-up email",
        "webDetails": "URLs and QR codes",
        "studioDetails": "Primary Piece, Letter, Outer, BRE Design, Primary Piece, Letter, Email copy",
        "generalNotes": "46447",
        "deptName": "Fundraising"
    },
    {
        "activity": "Retention - September Mailing 2027",
        "deliveryDate": "September 2027",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": "Email Journey - pre-mailing email and then follow-up email",
        "webDetails": "URLs and QR codes",
        "studioDetails": "Primary Piece, Letter, Outer, BRE Design, Primary Piece, Letter, Email copy",
        "generalNotes": "46631",
        "deptName": "Fundraising"
    },
    {
        "activity": "Retention - Christmas Raffle 2027",
        "deliveryDate": "October 2027",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": "3 email journey - launch, reminder, last chance",
        "webDetails": "Amends to existing page - can use CMS access",
        "studioDetails": "Copy and Design for Letter, Outer, BRE, tickets",
        "generalNotes": "46661",
        "deptName": "Fundraising"
    },
    {
        "activity": "Retention - Cash Appeal Xmas Emails 2027",
        "deliveryDate": "November 2027",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": "3 email journey - launch, follow-up, pre Xmas email",
        "webDetails": null,
        "studioDetails": "Email copy for 3 emails and banner design",
        "generalNotes": "46692",
        "deptName": "Fundraising"
    },
    {
        "activity": "Legacy - Propensity Mailing",
        "deliveryDate": "Jan/Feb 27",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": "1 email sent post mailing",
        "webDetails": null,
        "studioDetails": "Bookmark/insert, Letter, Outer, BRE Design, Primary Piece, Letter, Email copy",
        "generalNotes": "Jan/Feb 27",
        "deptName": "Fundraising"
    },
    {
        "activity": "Legacy - Cold digital activity - Free Wills Month ads",
        "deliveryDate": "March and October 27",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Refresh of previous creative",
        "generalNotes": "March and October 27",
        "deptName": "Fundraising"
    },
    {
        "activity": "Legacy - Cold digital activity - Remember a Charity",
        "deliveryDate": "September 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Refresh of previous creative",
        "generalNotes": "46292",
        "deptName": "Fundraising"
    },
    {
        "activity": "Legacy event",
        "deliveryDate": "March 2027",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Email",
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": "1 invitation email, 2 follow up chaser emails",
        "webDetails": null,
        "studioDetails": "Email copy for the 3 emails and banner design",
        "generalNotes": "46473",
        "deptName": "Fundraising"
    },
    {
        "activity": "Legacy - brand acquisition integration project",
        "deliveryDate": "September 2026",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Email"
        ],
        "status": "Tentative",
        "emailDetails": "TBC - potential journey work",
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "46291",
        "deptName": "Fundraising"
    },
    {
        "activity": "Legacy - proposition work",
        "deliveryDate": "September 2026",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Web",
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": "TBC - potential journey work",
        "webDetails": "See  general notes",
        "studioDetails": "See general notes",
        "generalNotes": "46291",
        "deptName": "Fundraising"
    },
    {
        "activity": "Legacy - Free wills journey updates",
        "deliveryDate": "26/27 Q1",
        "workType": "BAU",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": "TBC - journey work",
        "webDetails": "See general notes",
        "studioDetails": "See general notes",
        "generalNotes": "26/27 Q1",
        "deptName": "Fundraising"
    },
    {
        "activity": "Dig Deeper video - celebrating 10 years of Dig Deeper's fundraising and thanking them for raising £116k",
        "deliveryDate": "TBD - no specific date yet. Could wait to tie in plaque in labs",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "I will provide photos and any user-generated video content I can for the video, then will need creative support to create a video. Likely some copy, music and editing.",
        "generalNotes": "TBD - no specific date yet. Could wait to tie in plaque in labs",
        "deptName": "Fundraising"
    },
    {
        "activity": "Dig Deeper plaque in labs",
        "deliveryDate": "Whenever the lab artwork updates are ready",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "I will need to confirm with the Dig Deeper organisers what copy they would like on the plaque",
        "generalNotes": "Whenever the lab artwork updates are ready",
        "deptName": "Fundraising"
    },
    {
        "activity": "Next Donor Recruitment Campaign",
        "deliveryDate": "26/27 Q2",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Unclear yet as still in discussion phase but may require Studio input to support on the creation of assets tailored for Next to support a donor recruitment campaign",
        "generalNotes": "26/27 Q2",
        "deptName": "Fundraising"
    },
    {
        "activity": "Omaze new application for support in 2027",
        "deliveryDate": "Summer 2026 to receive the RFP",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Design and copy support required to build the new application for support from Omaze. Updating previous application with new information",
        "generalNotes": "Summer 2026 to receive the RFP",
        "deptName": "Fundraising"
    },
    {
        "activity": "Lactalis end of partnership / recognition of £100k",
        "deliveryDate": "December 2027/January 2027",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": "Amendment to their current webpage to note the impact of their support over the past four years, including potential recognition of their plaque in labs.",
        "studioDetails": "Plaque in labs design - they are aiming to hit £100k by the end of the partnership. Potential design and copy support for recognising the impact of partnership.",
        "generalNotes": "December 2027/January 2027",
        "deptName": "Fundraising"
    },
    {
        "activity": "Ongoing account management support",
        "deliveryDate": "As required - to support stewardship of our partnerships",
        "workType": "BAU",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "As required - to support stewardship of our partnerships",
        "deptName": "Fundraising"
    },
    {
        "activity": "Corporate webpages review including adding the pharma page which is outstanding from 25/26",
        "deliveryDate": "TBC - work being organised 25/26 Q4",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": "We would like to align with the website project, to ensure all our pages are updated and include more interactive ways for potential partners to get in touch with the team.",
        "studioDetails": null,
        "generalNotes": "TBC - work being organised 25/26 Q4",
        "deptName": "Fundraising"
    },
    {
        "activity": "Give at checkout marketing",
        "deliveryDate": "26/27 Q1",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": "Activity was paused for this year due to other priorities, and also wanting to align this with the new website project. Support needed on how this offering could be integrated into any current / proposed email journeys for the organisation",
        "webDetails": "Advice from the web team on how this project would sit best on the website, and how we can be raising awareness of the give at checkout / other ways to support offerings within fundraising",
        "studioDetails": "Design and copy support, potential new assets and copy to bring the opportunities to life.",
        "generalNotes": "26/27 Q1",
        "deptName": "Fundraising"
    },
    {
        "activity": "Charity of the Year selection and voting social media assets",
        "deliveryDate": "25/26 Q4 and 26/27 Q1",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Design series of approved graphic content with messages that showcase Anthony Nolan human stories, impact and reasons employees (and public) should vote for Anthony Nolan to be a company charity partner.  Most likely formats are LinkedIn and X, possibly Instagram",
        "generalNotes": "25/26 Q4 and 26/27 Q1",
        "deptName": "Fundraising"
    },
    {
        "activity": "DTS video and PowerPoint pitch deck",
        "deliveryDate": "26/27 Q1 or Q2",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Tentative",
        "emailDetails": "For use at DTS specific cultivation events, and for prospecting with DTS priority leads",
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "26/27 Q1 or Q2",
        "deptName": "Fundraising"
    },
    {
        "activity": "DTS proposal document",
        "deliveryDate": "26/27 Q1",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Design support please, for a case for support document that fundraisers can edit to fit their audience.",
        "generalNotes": "26/27 Q1",
        "deptName": "Fundraising"
    },
    {
        "activity": "Equity social media image pack",
        "deliveryDate": "26/27 during the year",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Tentative",
        "emailDetails": "Would be valuable to have an Equity version of the existing slide show packages that Studio has produced for other strategic areas. This is a perennial need that we've spotted in our dialogue with companies that are interested in Diversity and Equity.",
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "26/27 during the year",
        "deptName": "Fundraising"
    },
    {
        "activity": "Support with the design and formatting of the current corporate newsletter, whilst we are awaiting corporate audiences being included in the wider organisational newsletter and mass communications.",
        "deliveryDate": "26/27 during the year",
        "workType": "BAU",
        "scope": "New",
        "functionsRequired": [
            "Email"
        ],
        "status": "Tentative",
        "emailDetails": "Advice on how to create a more visual newsletter, track engagement and drive up responses to calls to action.",
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "26/27 during the year",
        "deptName": "Fundraising"
    },
    {
        "activity": "Sponsorship deck design, compiling all 2026 sponsorship offers that can be shared with businesses, securing conversations early in the year before marketing budgets are spent down.",
        "deliveryDate": "26/27 Q1 latest",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "26/27 Q1 latest",
        "deptName": "Fundraising"
    },
    {
        "activity": "Jingle Jam fundraising assets",
        "deliveryDate": "26/27 Q2 or Q3",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "26/27 Q2 or Q3",
        "deptName": "Fundraising"
    },
    {
        "activity": "Recut of the Anthony Nolan Brand video. A shorter video (30-45 seconds) that can be played at corporate events in offices and at major gala events.",
        "deliveryDate": "26/27 Q2",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "We can work together with Studio to design the storyline and fit the shorter time format.",
        "generalNotes": "26/27 Q2",
        "deptName": "Fundraising"
    },
    {
        "activity": "Hold 10% time to support any ad-hoc NB pitches",
        "deliveryDate": "26/27 during the year",
        "workType": "BAU",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "26/27 during the year",
        "deptName": "Fundraising"
    },
    {
        "activity": "Christmas Appeal assets, which may include infographics, copy support, email design or others.",
        "deliveryDate": "26/27 Q3",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "26/27 Q3",
        "deptName": "Fundraising"
    },
    {
        "activity": "Creation of one UK map of Anthony Nolan locations, which can be inserted in to decks to demonstrate overlap with businesses locations.",
        "deliveryDate": "26/27 during the year",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "26/27 during the year",
        "deptName": "Fundraising"
    },
    {
        "activity": "Supporter Survey",
        "deliveryDate": "TBC",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": "1. Yes please 2. Three 3. One-off sends 4. Email team",
        "webDetails": "1. Yes please 2. Will be a new web page - drawing on example of form previously created 3. New page build - drawing on example of previous form build.",
        "studioDetails": "1. Exact requirements to be decided.  2. not yet",
        "generalNotes": null,
        "deptName": "Fundraising"
    },
    {
        "activity": "Gift Aid Refresh Email",
        "deliveryDate": "TBC",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": "1. yes please 2. Two 3. One-off sends 4. Email Team",
        "webDetails": null,
        "studioDetails": "1. Exact requirements to be decided.  2. not yet",
        "generalNotes": null,
        "deptName": "Fundraising"
    },
    {
        "activity": "Onboarding Journey",
        "deliveryDate": "FY 2026-27 Q1",
        "workType": "New",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": "1. We will reuse the Omaze journey but happy to hear any suggestions 2. Eight 3. Automated journey 4. I will build it",
        "webDetails": null,
        "studioDetails": "1. Copy will need to be reviewed to make sure is still relevant",
        "generalNotes": "FY 2026-27 Q1",
        "deptName": "Fundraising"
    },
    {
        "activity": "60th Birthday email",
        "deliveryDate": "FY 2025-26 Q4",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": "1. We have already planned out content and know the audience 2. One 3. Solus email 4. I will build it",
        "webDetails": null,
        "studioDetails": "1. We have copy drafted but would like Studio to review",
        "generalNotes": "FY 2025-26 Q4",
        "deptName": "Fundraising"
    },
    {
        "activity": "Active on register aged 50-60 journey",
        "deliveryDate": "FY 2026-27 Q2 or Q3",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": "1. Yes please 2. TBC could be 8-10 3. Automated journey 4. I will build it",
        "webDetails": null,
        "studioDetails": "1. Yes please. Copy and assets for the whole automated journey, but mainly get your creative advice to determine what is relevant for this audience. Happy to prepare copy drafts and have Studio to review",
        "generalNotes": "FY 2026-27 Q2 or Q3",
        "deptName": "Fundraising"
    },
    {
        "activity": "Supporter Recognition Wall",
        "deliveryDate": "FY 2026-27 Q1 and onwards",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "1. Besides the recognition blocks, we will need to create a supporter form for them to sign off their name going in the wall, would be great if Studio can help with the design of this form 2. No",
        "generalNotes": "FY 2026-27 Q1 and onwards",
        "deptName": "Fundraising"
    },
    {
        "activity": "Donation thank you email refresh",
        "deliveryDate": "FY 2026-27 Q3 or Q4 (whenever there is capacity)",
        "workType": "New",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": "1. Yes please, in particular around having automated thank you emails that align with the initial ask and not just one size fits all 2. One email template that can be personalised per campaign 3. Solus email  but connected to the donation forms 4. I can build it",
        "webDetails": "Adding the web team as it is possible we might need to check how the email is connected to the donation form in the website",
        "studioDetails": null,
        "generalNotes": "FY 2026-27 Q3 or Q4 (whenever there is capacity)",
        "deptName": "Fundraising"
    },
    {
        "activity": "Baseline email journey phase 2",
        "deliveryDate": "FY 2026-27 Q3 or Q4",
        "workType": "BAU",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": "1. We have content for 12x emails but we want to scale up based on results from first 6 months. 2. Currently one email per month but thinking to increase volume to two per month if the programme is proven to be successful 3. Monthly one-off emails 4. I can build them although depending on volume the email team's support would be needed",
        "webDetails": null,
        "studioDetails": "1. Copy and assets for emails will be required, this canbe worked on a quarterly basis once the content is defined for the next quarter",
        "generalNotes": "FY 2026-27 Q3 or Q4",
        "deptName": "Fundraising"
    },
    {
        "activity": "High-Value Supporter  / VIP Pack",
        "deliveryDate": "FY 2026-27 Q3 or Q4",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "FY 2026-27 Q3 or Q4",
        "deptName": "Fundraising"
    },
    {
        "activity": "High-Value Brand templates",
        "deliveryDate": "Q4 and FY 26-27 Q1 onwards",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Design Support Production of reusable templates for new HV brand, including (but full list TBC): - PowerPoint template - Document template - Proposal design template(s) - Email template(s) - A4 handout template - Social post template(s)",
        "generalNotes": "Q4 and FY 26-27 Q1 onwards",
        "deptName": "Fundraising"
    },
    {
        "activity": "High-Value Brand collateral",
        "deliveryDate": "Q1 26-27 onwards",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Design and Copy Support Production of (primarily printed) materials for use with HV prospects, including (but full list TBC): - A4 document folder - Various A4 inserts outlining projects, ways to give, impact - Handout materials for events - Gifts/merch for HV supporters e.g. badges",
        "generalNotes": "Q1 26-27 onwards",
        "deptName": "Fundraising"
    },
    {
        "activity": "High-Value Brand reusable event materials",
        "deliveryDate": "Q2 26-27",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Design Support Creation of reusable designs for philanthropy and corporate event materials, including (full list TBC): - invitations (printed and email) - programme/handout - banner designs - stage design - namecards, badges, etc - document designs - social media designs",
        "generalNotes": "Q2 26-27",
        "deptName": "Fundraising"
    },
    {
        "activity": "Privacy Policy update",
        "deliveryDate": "Q1 26-27",
        "workType": "New",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": "1. Probably not - just one email to everyone on the database in practice! 2. One. 3. Solus 4. Email Team please! All this is is a plain, brief email notifying contacts on Reef and/or Coral that AN's Privacy Policy has been updated, briefly summarising the changes and linking to the webpage for the Privacy Policy.",
        "webDetails": "1. No 2. Amend to one current page (Privacy Policy) 3. Unsure. Fundraising can't do it, but I don't know whether Legal normally do their own webpage edits or not?",
        "studioDetails": null,
        "generalNotes": "Q1 26-27",
        "deptName": "Fundraising"
    },
    {
        "activity": "Campaign visual identity",
        "deliveryDate": "Q3 26-27 to Q2 27-28",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Design and Copy Support Likely to include: - Brand guidelines appendix - Name and tagline development - Wordmark or equivalent - Photography and use of art/colour guidance - Additional graphic element(s)",
        "generalNotes": "Q3 26-27 to Q2 27-28",
        "deptName": "Fundraising"
    },
    {
        "activity": "Campaign messaging",
        "deliveryDate": "Q3 26-27 to Q2 27-28",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Copy Support Development of public facing key messaging based on Campaign Feasibility Study and Case for Support - adapting these for different audiences, lengths, uses etc and establishing a Campaign personality and tone of voice",
        "generalNotes": "Q3 26-27 to Q2 27-28",
        "deptName": "Fundraising"
    },
    {
        "activity": "Campaign templates",
        "deliveryDate": "Q3 26-27 to Q2 27-28",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Design Support Creation of reusable designs for Campaign materials and comms, including: - PowerPoint template - Document template - Letterhead - Proposal design template(s) - Impact report template(s) - Email template(s) - Social media template(s) - Video design",
        "generalNotes": "Q3 26-27 to Q2 27-28",
        "deptName": "Fundraising"
    },
    {
        "activity": "Campaign microsite",
        "deliveryDate": "Q3 27-28 onwards",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": "1. Yes  2. New web pages - in practice will be a microsite, probably with different visual feel (while still recognisably AN) 3. Very likely to need web team support",
        "studioDetails": "Design and Copy Support Bringing the Campaign visual identity and messaging to life in a series of Campaign web pages, covering the full range of Fundraising activities and ways to give and promoting/explaining the Campaign themes and pillars",
        "generalNotes": "Q3 27-28 onwards",
        "deptName": "Fundraising"
    },
    {
        "activity": "Campaign video",
        "deliveryDate": "Q4 27-28 or beyond",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Design and Copy Support Production of an introductory video(s) explaining and selling the big idea behind the Campaign, primarily for both High Value and internal stakeholder audiences",
        "generalNotes": "Q4 27-28 or beyond",
        "deptName": "Fundraising"
    },
    {
        "activity": "Paediatric study day",
        "deliveryDate": "May 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "46143",
        "deptName": "Fundraising"
    },
    {
        "activity": "Stewardship Reception",
        "deliveryDate": "September 2026",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Tentative",
        "emailDetails": "TBC. Support may be needed to send invite.",
        "webDetails": null,
        "studioDetails": "Design and copy support for event comms, event materials and event branding. May need additional support for speeches. Event materials TBC.",
        "generalNotes": "46291",
        "deptName": "Fundraising"
    },
    {
        "activity": "Healthcare Professionals Day",
        "deliveryDate": "TBC",
        "workType": "BAU",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "TBC",
        "deptName": "Fundraising"
    },
    {
        "activity": "Graft 2026",
        "deliveryDate": "November 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": "Update to Graft webpage with this years event details and branding",
        "studioDetails": "Copy and Design support for email invite, chaser, ticket website, power point, and other TBC event materials",
        "generalNotes": "46327",
        "deptName": "Fundraising"
    },
    {
        "activity": "Clinical Retreat",
        "deliveryDate": "TBC",
        "workType": "BAU",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": null,
        "deptName": "Fundraising"
    },
    {
        "activity": "Carol Concert 2026",
        "deliveryDate": "TBC",
        "workType": "BAU",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": null,
        "deptName": "Fundraising"
    },
    {
        "activity": "Update your details (comms preferences) REEF",
        "deliveryDate": "FY 2026-27 Q4 or beyond (whenever there is capacity)",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": "1. This will probably be one email similar to the one used for Coral audiences",
        "webDetails": "1. The email will direct to a form that will need to be connected to REEF, the web team can advise how to host this type of form on the website.",
        "studioDetails": "1. As thereis a similar form set up for Register audiences on Coral, I would need Studio's support by proof-reading both the email and web form",
        "generalNotes": "FY 2026-27 Q4 or beyond (whenever there is capacity)",
        "deptName": "Fundraising"
    },
    {
        "activity": "Philanthropy website updates",
        "deliveryDate": "Q1 26-27",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": "1. No just some straightforward updates. 2. Amends 3. Please can the web team do these",
        "studioDetails": null,
        "generalNotes": "Q1 26-27",
        "deptName": "Fundraising"
    },
    {
        "activity": "Giving Circle Phase 1",
        "deliveryDate": "Q2 26/27 - go live by end of August",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": "1. Yes please 2. We are looking to develop 1-2 email templates that can be used in Outlook to talk to supporters about the Giving Circle",
        "webDetails": "1. Yes please 2. This will be a new webpage with information about the Giving Circle 3. Would be great if this is built by the web team",
        "studioDetails": "1. Yes please. For this phase we are looking to develop the assets needed for cultivation of Giving Circle supporters, so most of them are informational. The assets needed are a mix of collateral and digital assets including: pitch deck, tier inserts, branded folder, CEO letter, webpage, email template, postcards, etc",
        "generalNotes": "Q2 26/27 - go live by end of August",
        "deptName": "Fundraising"
    },
    {
        "activity": "Giving Circle Phase 2",
        "deliveryDate": "Q3-Q4 26/27 - ready for end of January",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": "1. Yes please 2. We would like to have some advice around a possible stewardship journey for this audience",
        "webDetails": "2. On this phase would be great to review the Giving Circle webpage and if needed, update information, adding more content, etc",
        "studioDetails": "1. Yes please. For this phase we are looking to develop event materials such as pop up banners, table tops, invite templates, branded power point template for use on screens, etc, as well as the assets neede for the Giving Circle supporters such as pin badges, backing card, branded pens, thank you cards, impact report, newsletter template, etc",
        "generalNotes": "Q3-Q4 26/27 - ready for end of January",
        "deptName": "Fundraising"
    },
    {
        "activity": "Giving Circle video",
        "deliveryDate": "Q1 27/28 - by end of April",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "Q1 27/28 - by end of April",
        "deptName": "Fundraising"
    },
    {
        "activity": "Community marketing email",
        "deliveryDate": "June",
        "workType": "BAU",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": "Single email. Would like support with the build if possible, and welcome the email team's feedback on copy etc!",
        "webDetails": null,
        "studioDetails": "Copy support/feedback is always welcomed depending on capacity",
        "generalNotes": "June",
        "deptName": "Fundraising"
    },
    {
        "activity": "Community marketing email series",
        "deliveryDate": "October",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Tentative",
        "emailDetails": "We would like to potentially test ringfencing a specific set of supporters to then take on a short term email journey, potentially 4/5 emails across a 3 month period. Would welcome ideas and feedback. Audience and concept TBC",
        "webDetails": null,
        "studioDetails": "Copy support/feedback is always welcomed depending on capacity",
        "generalNotes": "October",
        "deptName": "Fundraising"
    },
    {
        "activity": "Community fundraising materials",
        "deliveryDate": "May",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "We need some more resources to help us promote different ways to fundraise. We would like to make up some small packs of materials for specific types of fundraising. These different packs would contain similar things, so I would hope we could save wokr by using similar templates. The packs would be for -   Coffee & cake day (plus a corporate & schools version) Walking challenge (plus a corporate & schools version) Weddings Fundraise for a day (plus a corporate & schools version) Golf (plus a corporate version)  For each of these we would like a poster, leaflet, social media assets, and a bespoke thing relating to the activity (eg: cake flags)",
        "generalNotes": "May",
        "deptName": "Fundraising"
    },
    {
        "activity": "IAOF automated email journey refresh",
        "deliveryDate": "December",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": "Refresh current journey",
        "webDetails": null,
        "studioDetails": "Copy support/feedback is always welcomed depending on capacity",
        "generalNotes": "December",
        "deptName": "Fundraising"
    },
    {
        "activity": "In Mem automated email journey refresh",
        "deliveryDate": "June",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": "Refresh current journey",
        "webDetails": null,
        "studioDetails": "Copy support/feedback is always welcomed depending on capacity",
        "generalNotes": "June",
        "deptName": "Fundraising"
    },
    {
        "activity": "In Mem Light a Star",
        "deliveryDate": "November",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": "Two emails  We would also like to explore how we can better integrate Light a Star with our Carols event We will potentially run some ads again, but this is TBC",
        "webDetails": null,
        "studioDetails": "Copy support/feedback is always welcomed depending on capacity. Design support will be needed",
        "generalNotes": "November",
        "deptName": "Fundraising"
    },
    {
        "activity": "Community Corporate post-gift email journey",
        "deliveryDate": "August",
        "workType": "BAU",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Tentative",
        "emailDetails": "A series of emails (4-5) that would automatically send to our CC supporters who give a one-off gift",
        "webDetails": null,
        "studioDetails": "Copy support/feedback is always welcomed depending on capacity",
        "generalNotes": "August",
        "deptName": "Fundraising"
    },
    {
        "activity": "Schools marketing email",
        "deliveryDate": "September",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Tentative",
        "emailDetails": "Marketing email to warm schools",
        "webDetails": null,
        "studioDetails": "Copy support/feedback is always welcomed depending on capacity",
        "generalNotes": "September",
        "deptName": "Fundraising"
    },
    {
        "activity": "Community website optimising",
        "deliveryDate": "October",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": "Would just like to keep this on the agenda, to continue to review and optimise our webpages where possible. Date is flexible",
        "studioDetails": null,
        "generalNotes": "October",
        "deptName": "Fundraising"
    },
    {
        "activity": "Royal Parks Half Marathon 2026 - marketing email",
        "deliveryDate": "June 2026",
        "workType": "BAU",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Tentative",
        "emailDetails": "1 email, no advice needed. One off send. Ideally built by email team",
        "webDetails": null,
        "studioDetails": "Copy for email with opening varients",
        "generalNotes": "46174",
        "deptName": "Fundraising"
    },
    {
        "activity": "Royal Parks Half Marathon 2027 - ballot marketing email",
        "deliveryDate": "January 2027",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": "1 email, no advice needed. One off send. Ideally built by email team",
        "webDetails": null,
        "studioDetails": "Copy for email with opening varients",
        "generalNotes": "46388",
        "deptName": "Fundraising"
    },
    {
        "activity": "Royal Parks Half Marathon 2027 - Meta ads",
        "deliveryDate": "December 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Copy for ads and potential creatives",
        "generalNotes": "46357",
        "deptName": "Fundraising"
    },
    {
        "activity": "Royal Parks Half Marathon 2027 - marketing email",
        "deliveryDate": "June 2027",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Tentative",
        "emailDetails": "1 email, no advice needed. One off send. Ideally built by email team",
        "webDetails": null,
        "studioDetails": "Copy for email with opening varients",
        "generalNotes": "46539",
        "deptName": "Fundraising"
    },
    {
        "activity": "Paris Marathon 2027 Launch - Meta ads",
        "deliveryDate": "April 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Copy for ads and potential creatives",
        "generalNotes": "46113",
        "deptName": "Fundraising"
    },
    {
        "activity": "Paris Marathon 2027 Launch - marketing email",
        "deliveryDate": "July 2026",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": "1 email, no advice needed. One off send. Ideally built by email team",
        "webDetails": null,
        "studioDetails": "Copy for email with opening varients",
        "generalNotes": "46204",
        "deptName": "Fundraising"
    },
    {
        "activity": "Paris Marathon 2028 Launch - Meta ads",
        "deliveryDate": "April 2027",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Copy for ads and potential creatives",
        "generalNotes": "46478",
        "deptName": "Fundraising"
    },
    {
        "activity": "Overseas email",
        "deliveryDate": "May 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": "1 email, no advice needed. One off send. Ideally built by email team",
        "webDetails": null,
        "studioDetails": "Copy for email with opening varients",
        "generalNotes": "46143",
        "deptName": "Fundraising"
    },
    {
        "activity": "UK Challenges 2027 - Spring burst - Meta ads",
        "deliveryDate": "September 2026",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Copy for ads and potential creatives",
        "generalNotes": "46266",
        "deptName": "Fundraising"
    },
    {
        "activity": "UK Challenges 2027 - Summer burst - Meta ads",
        "deliveryDate": "December 2026",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Copy for ads and potential creatives",
        "generalNotes": "46357",
        "deptName": "Fundraising"
    },
    {
        "activity": "UK Challenges 2027 - Autumn burst - Meta ads",
        "deliveryDate": "March 2027",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Copy for ads and potential creatives",
        "generalNotes": "46447",
        "deptName": "Fundraising"
    },
    {
        "activity": "London Landmarks Half Marathon 2027 - marketing email",
        "deliveryDate": "July 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": "1 email with dynamic content for different audiences. One-off send. Ideally built by email team",
        "webDetails": null,
        "studioDetails": "Copy and potential creative for email header/ body image. Copy can be refreshed from previous years but will need amending.",
        "generalNotes": "46204",
        "deptName": "Fundraising"
    },
    {
        "activity": "London Landmarks Half Marathon 2027 - Meta ads",
        "deliveryDate": "June 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Copy and creatives for ads - assets have been created previously through Bynder and Studio which could be updated in some cases",
        "generalNotes": "46174",
        "deptName": "Fundraising"
    },
    {
        "activity": "London Landmarks Half Marathon 2027 - Meta ads for NY",
        "deliveryDate": "December 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Copy and creatives for ads - assets have been created previously through Bynder and Studio which could be updated in some cases",
        "generalNotes": "46357",
        "deptName": "Fundraising"
    },
    {
        "activity": "London Marathon 2027 - warm up and launch emails",
        "deliveryDate": "April 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": "3 x emails (one-off sends but using same data) with dynamic content for different audiences. 1 warm up email, 2 launch emails (data split between the two). Ideally built by email team",
        "webDetails": "Updates to the fomatting and look and feel to be consistent with the emails and messaging",
        "studioDetails": "Copy and creatives for emails",
        "generalNotes": "46113",
        "deptName": "Fundraising"
    },
    {
        "activity": "London Marathon 2027 - ballot results emails",
        "deliveryDate": "May 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": "Emails to people who tick to hear from Anthony Nolan in the official LM ballot. There will be 5 emails total; one retention email, one good luck email, one successful in the ballot, one unsuccessful in the ballot, one follow up to successful  runners. Not all runners will get all the emails. There will be dynamic content for these emails. Ideally built by email team.",
        "webDetails": "Updates to the fomatting and look and feel to be consistent with the emails and messaging",
        "studioDetails": "Copy and creatives for emails",
        "generalNotes": "46143",
        "deptName": "Fundraising"
    },
    {
        "activity": "London Marathon 2027 - ballot place ads",
        "deliveryDate": "January 2027",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Copy and creatives for ads - assets have been created previously through Bynder and Studio which could be updated in some cases",
        "generalNotes": "46388",
        "deptName": "Fundraising"
    },
    {
        "activity": "London Marathon 2027 - volunteer ads",
        "deliveryDate": "March 2027",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Copy for ads and potential creatives",
        "generalNotes": "46447",
        "deptName": "Fundraising"
    },
    {
        "activity": "London Marathon 2027 - volunteer email",
        "deliveryDate": "March 2027",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Tentative",
        "emailDetails": "1 email, no advice needed. One off send. Ideally built by email team",
        "webDetails": null,
        "studioDetails": "Copy and creatives for emails",
        "generalNotes": "46447",
        "deptName": "Fundraising"
    },
    {
        "activity": "Great North Run 2027 - launch emails",
        "deliveryDate": "September 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": "2 x emails (one-off sends but using same data) with dynamic content for different audiences. 1 warm up email, 1 launch emails. Ideally built by email team",
        "webDetails": "Updates to the fomatting and look and feel to be consistent with the emails and messaging",
        "studioDetails": "Copy and creatives for emails",
        "generalNotes": "46266",
        "deptName": "Fundraising"
    },
    {
        "activity": "Great North Run 2027 - launch ads",
        "deliveryDate": "September 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Copy and creatives for ads - assets have been created previously through Bynder and Studio which could be updated in some cases",
        "generalNotes": "46266",
        "deptName": "Fundraising"
    },
    {
        "activity": "Great North Run 2027- Meta ads for NY and Jan ballot period",
        "deliveryDate": "December 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Copy and creatives for ads - assets have been created previously through Bynder and Studio which could be updated in some cases",
        "generalNotes": "46357",
        "deptName": "Fundraising"
    },
    {
        "activity": "Great North Run 2027 - ballot results emails",
        "deliveryDate": "September 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": "2 x emails (one-off sends) - one unsuccessful and one successful - only going to those who tick to hear from AN in the official ballot with dynamic content variations. Ideally built by email team",
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "46266",
        "deptName": "Fundraising"
    },
    {
        "activity": "Great North Run 2027 - April/May marketing",
        "deliveryDate": "April 2027",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Tentative",
        "emailDetails": "1 x email (one-off send) with dynamic content variations",
        "webDetails": null,
        "studioDetails": "Copy and potential creative for email header/ body image and further ads. Copy can be refreshed from previous years but will need amending.",
        "generalNotes": "46478",
        "deptName": "Fundraising"
    },
    {
        "activity": "London Landmarks Half Marathon 2028 - marketing email",
        "deliveryDate": "July 2027",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": "1 email with dynamic content for different audiences. One-off send. Ideally built by email team",
        "webDetails": null,
        "studioDetails": "Copy and potential creative for email header/ body image. Copy can be refreshed from previous years but will need amending.",
        "generalNotes": "46569",
        "deptName": "Fundraising"
    },
    {
        "activity": "London Landmarks Half Marathon 2028 - Meta ads",
        "deliveryDate": "June 2027",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Copy and creatives for ads - assets have been created previously through Bynder and Studio which could be updated in some cases",
        "generalNotes": "46539",
        "deptName": "Fundraising"
    },
    {
        "activity": "London Marathon 2028 - warm up and launch emails",
        "deliveryDate": "April 2027",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": "3 x emails (one-off sends but using same data) with dynamic content for different audiences. 1 warm up email, 2 launch emails (data split between the two). Ideally built by email team",
        "webDetails": "Updates to the fomatting and look and feel to be consistent with the emails and messaging",
        "studioDetails": "Copy and creatives for emails",
        "generalNotes": "46478",
        "deptName": "Fundraising"
    },
    {
        "activity": "London Marathon 2028 - ballot results emails",
        "deliveryDate": "May 2027",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": "Emails to people who tick to hear from Anthony Nolan in the official LM ballot. There will be 5 emails total; one retention email, one good luck email, one successful in the ballot, one unsuccessful in the ballot, one follow up to successful  runners. Not all runners will get all the emails. There will be dynamic content for these emails. Ideally built by email team.",
        "webDetails": "Updates to the fomatting and look and feel to be consistent with the emails and messaging",
        "studioDetails": "Copy and creatives for emails",
        "generalNotes": "46508",
        "deptName": "Fundraising"
    },
    {
        "activity": "London Marathon 2028 - CAP web ads",
        "deliveryDate": "December 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Copy and creative for web ads - may be able to update from previous year depending on results and specs",
        "generalNotes": "46357",
        "deptName": "Fundraising"
    },
    {
        "activity": "Great North Run 2028 - launch emails",
        "deliveryDate": "September 2027",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": "2 x emails (one-off sends but using same data) with dynamic content for different audiences. 1 warm up email, 1 launch emails. Ideally built by email team",
        "webDetails": "Updates to the fomatting and look and feel to be consistent with the emails and messaging",
        "studioDetails": "Copy and creatives for emails",
        "generalNotes": "46631",
        "deptName": "Fundraising"
    },
    {
        "activity": "Great North Run 2028 - launch ads",
        "deliveryDate": "September 2027",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Copy and creatives for ads - assets have been created previously through Bynder and Studio which could be updated in some cases",
        "generalNotes": "46631",
        "deptName": "Fundraising"
    },
    {
        "activity": "Skydive Email/ads (TBC)",
        "deliveryDate": "End March April 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Tentative",
        "emailDetails": "Plan to send one email but open to hearing the teams experties on this. I would like some help writing engaging content for the email. One off send. Please can the team build the email.",
        "webDetails": null,
        "studioDetails": "I require copy and creative from the 2026 NY campaign that never when live, just refershed no NY messaging.",
        "generalNotes": "End March April 2026",
        "deptName": "Fundraising"
    },
    {
        "activity": "DYOT find your run email",
        "deliveryDate": "May 5th 2026",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": "Yes, I would like help with copy and building the email.One off send.",
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "May 5th 2026",
        "deptName": "Fundraising"
    },
    {
        "activity": "Skydive email and ads BCAM",
        "deliveryDate": "June/July 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Tentative",
        "emailDetails": "Plan to send one email but open to hearing the teams experties on this. I would like some help writing engaging content for the email. One off send. Please can the team build the email.",
        "webDetails": null,
        "studioDetails": "I require copy and creative for three ads. Assets have been developed previously in 2024 and can be updated.",
        "generalNotes": "June/July 2026",
        "deptName": "Fundraising"
    },
    {
        "activity": "LTOB Email and ads",
        "deliveryDate": "June 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": "Yes, I would like help with copy and building the email.One off send.",
        "webDetails": null,
        "studioDetails": "I require copy and creative for three ads. This has been done before so can refrehsed.",
        "generalNotes": "46174",
        "deptName": "Fundraising"
    },
    {
        "activity": "DYOT find your local run email and ads",
        "deliveryDate": "August 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": "Not sure if an email like this has been done in the past, but would like to try to segment by location. One email. I will need help with build and copy.",
        "webDetails": null,
        "studioDetails": "3x Refrehsed copy and creatives",
        "generalNotes": "46235",
        "deptName": "Fundraising"
    },
    {
        "activity": "Berlin Applications Email and Ads and story",
        "deliveryDate": "September 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": "One email. I will need help with build and copy can be refereshed from the 2025 email, however, we are trying without Paris included",
        "webDetails": null,
        "studioDetails": "3x Refrehsed copy and creatives",
        "generalNotes": "46266",
        "deptName": "Fundraising"
    },
    {
        "activity": "DYOT Cardiff Half ballot and ERF Email and ads",
        "deliveryDate": "October 2026",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Tentative",
        "emailDetails": "One email, similar to other DYOT emails, but focusing on Cardiff and EMF. I will need help with the copy and build,",
        "webDetails": null,
        "studioDetails": "3x Refrehsed copy and creatives",
        "generalNotes": "46296",
        "deptName": "Fundraising"
    },
    {
        "activity": "NY Campaign Ads Refresh",
        "deliveryDate": "December 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": "Similar to this years campaign, but TBC",
        "webDetails": null,
        "studioDetails": "Refrshed copy and creatives",
        "generalNotes": "46357",
        "deptName": "Fundraising"
    },
    {
        "activity": "LTOB Launch email and ads and story",
        "deliveryDate": "February 2027",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Tentative",
        "emailDetails": "Yes, I would like help with copy and building the email.One off send.",
        "webDetails": null,
        "studioDetails": "3x Refrehsed copy and creatives",
        "generalNotes": "46419",
        "deptName": "Fundraising"
    },
    {
        "activity": "Skydive email and ads (Jump month july)",
        "deliveryDate": "March 2027",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Tentative",
        "emailDetails": "Yes, I would like help with copy and building the email. Could try a warm up and a follow up email?",
        "webDetails": null,
        "studioDetails": "3x Refrehsed copy and creatives",
        "generalNotes": "46447",
        "deptName": "Fundraising"
    },
    {
        "activity": "Skydive email and ads (BCAM)",
        "deliveryDate": "June 2027",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Tentative",
        "emailDetails": "Yes, I would like help with copy and building the email. Could try a warm up and a follow up email?",
        "webDetails": null,
        "studioDetails": "3x Refrehsed copy and creatives",
        "generalNotes": "46539",
        "deptName": "Fundraising"
    },
    {
        "activity": "LOTB email and ads",
        "deliveryDate": "June 2027",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Tentative",
        "emailDetails": "Yes, I would like help with copy and building the email.One off send.",
        "webDetails": null,
        "studioDetails": "3x Refrehsed copy and creatives",
        "generalNotes": "46539",
        "deptName": "Fundraising"
    },
    {
        "activity": "DYOT email - find your run, none london marathon sign ups",
        "deliveryDate": "May 2027",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": "Yes, I would like help with copy and building the email.One off send.",
        "webDetails": null,
        "studioDetails": "3x Refrehsed copy and creatives",
        "generalNotes": "46508",
        "deptName": "Fundraising"
    },
    {
        "activity": "Skydive BCAM",
        "deliveryDate": "June/july 2027",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": "Yes, I would like help with copy and building the email.One off send.",
        "webDetails": null,
        "studioDetails": "3x Refrehsed copy and creatives",
        "generalNotes": "June/july 2027",
        "deptName": "Fundraising"
    },
    {
        "activity": "LTOB Email and ads - Final push",
        "deliveryDate": "Augst 2027",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": "Yes, I would like help with copy and building the email.One off send.",
        "webDetails": null,
        "studioDetails": "3x Refrehsed copy and creatives",
        "generalNotes": "Augst 2027",
        "deptName": "Fundraising"
    },
    {
        "activity": "DYOT pushing a few events, Find your Half Cardiff and EMF",
        "deliveryDate": "September 2027",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": "Yes, I would like help with copy and building the email.One off send.",
        "webDetails": null,
        "studioDetails": "3x Refrehsed copy and creatives",
        "generalNotes": "46631",
        "deptName": "Fundraising"
    },
    {
        "activity": "Spring 2026 Events Impact Email",
        "deliveryDate": "June 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": "One email, duplicated and tweaked for each event. Ideally built by email team",
        "webDetails": null,
        "studioDetails": "Copy and storyteller needed",
        "generalNotes": "46174",
        "deptName": "Fundraising"
    },
    {
        "activity": "Autumn 2026 Events Impact Email",
        "deliveryDate": "November 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": "One email, duplicated and tweaked for each event. Ideally built by email team",
        "webDetails": null,
        "studioDetails": "Copy and storyteller needed",
        "generalNotes": "46327",
        "deptName": "Fundraising"
    },
    {
        "activity": "Spring 2027 Events Impact Email",
        "deliveryDate": "June 2027",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": "One email, duplicated and tweaked for each event. Ideally built by email team",
        "webDetails": null,
        "studioDetails": "Copy and storyteller needed",
        "generalNotes": "46539",
        "deptName": "Fundraising"
    },
    {
        "activity": "Developing of onboarding email journey for new Marrow volunteers",
        "deliveryDate": "September 2026",
        "workType": "New",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": "Advice on developing a light-touch journey for new volunteers",
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "46266",
        "deptName": "Register Development"
    },
    {
        "activity": "Review and update of university/ marrow webpages",
        "deliveryDate": "Q2",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": "Refresh web pages, content and images",
        "studioDetails": null,
        "generalNotes": "Q2",
        "deptName": "Register Development"
    },
    {
        "activity": "Community Web Pages Project",
        "deliveryDate": "Q2",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": "Advice, new web pages, web team to design but with access to update once live",
        "studioDetails": null,
        "generalNotes": "Q2",
        "deptName": "Register Development"
    },
    {
        "activity": "Education Ambassador Programme",
        "deliveryDate": "TBC",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": null,
        "deptName": "Register Development"
    },
    {
        "activity": "Circle of Influence resources",
        "deliveryDate": "Q2",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Tentative",
        "emailDetails": "Building on VT's existing emails, we'll need a version which goes to ACLT donors that ACLT are going to be contacting - unsure yet how many, it may be instead of VT's email or as well as",
        "webDetails": null,
        "studioDetails": "Copy primarily, but the resource need for the project is currently vague so unsure how much design we will need - possibly some support from design and brand to work on an email that has both us and ACLt visible",
        "generalNotes": "Q2",
        "deptName": "Register Development"
    },
    {
        "activity": "Partnerships Co-branding",
        "deliveryDate": "Q2",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Currently working with Brand on the parameters of what we're able to achieve, but likely that we'll begin with one partner (BeMoreFab) and explore the limits with co-branding with them as an initial example and a further brief will be pput in after when we're able to expand - but lots TBC. Planning meeting scheduled for end of Feb with Brand",
        "generalNotes": "Q2",
        "deptName": "Register Development"
    },
    {
        "activity": "Developing simple offboarding/onward comms journey for Marrow graduates/alumni",
        "deliveryDate": "Q1 - ready for July graduations",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": "Advice & support developing the journey & testing impact (click throughs). Automated journey, basedon graduation date, with CTA",
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "Q1 - ready for July graduations",
        "deptName": "Register Development"
    },
    {
        "activity": "New Marrow Merch branding/ creation",
        "deliveryDate": "March 2027",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Designa nd brandingof new merch, pending review and response to exisitng merch and feedback from Marrow in Q4 - Jan - March",
        "generalNotes": "46447",
        "deptName": "Register Development"
    },
    {
        "activity": "Marrow Resources & Merch Review & Refresh",
        "deliveryDate": "April26 - July 26",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Review and update of existing resources,  potentially new copy or designs.",
        "generalNotes": "April26 - July 26",
        "deptName": "Register Development"
    },
    {
        "activity": "Brand activations on campus - collabs/ local specific activiations",
        "deliveryDate": "June 2026",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "46174",
        "deptName": "Register Development"
    },
    {
        "activity": "Corporate Partnerships engagement materials",
        "deliveryDate": "Q3/4",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Tentative",
        "emailDetails": "Potential copywriting and design support for developing materials to engage corporate partners in one-off opportunities e.g Swabathons, donor recrtuiment competitions on campus. Pending project proposal.",
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "Q3/4",
        "deptName": "Register Development"
    },
    {
        "activity": "Marrow Conference",
        "deliveryDate": "July 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": "Copywriting support for confernce information, workshop, design assets",
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "46204",
        "deptName": "Register Development"
    },
    {
        "activity": "Marrow campaign packs mid-year",
        "deliveryDate": "November 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Tentative",
        "emailDetails": "Marrow campaign pack support to support recruitent on campus. New stories, designs, for new campaigns",
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "46356",
        "deptName": "Register Development"
    },
    {
        "activity": "School to Uni campaign",
        "deliveryDate": "September",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "September",
        "deptName": "Register Development"
    },
    {
        "activity": "Marrow alumni pack",
        "deliveryDate": "Q4",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Development of concept, design of a uni-leavers pack.",
        "generalNotes": "Q4",
        "deptName": "Register Development"
    },
    {
        "activity": "Partnerships Impact Report",
        "deliveryDate": "Q4",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Copy and design support to create an impact report similar to this, about our partners: https://nhsbtdbe.blob.core.windows.net/umbraco-assets-corp/37700/cgp-2023-24-progress-report-final-compressed.pdf",
        "generalNotes": "Q4",
        "deptName": "Register Development"
    },
    {
        "activity": "Patient Appeal family and patient resources",
        "deliveryDate": "Q1",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": "This may be better hosted online than in attachments so may require web",
        "studioDetails": "Information pack for families that support them in their appeal and showcase ways they and their networks can run an appeal.",
        "generalNotes": "Q1",
        "deptName": "Register Development"
    },
    {
        "activity": "Patient Appeal - resources for clinicians and patients in clinical settings",
        "deliveryDate": "Q2",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Promotional material that can be given to clinicians and families, available in hospitals, at roadshows, education days.",
        "generalNotes": "Q2",
        "deptName": "Register Development"
    },
    {
        "activity": "Patient appeal - development",
        "deliveryDate": "Q3",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": "Vivienne will be reviewing the developments needed to patient appeals and this project will be shaped by findings.",
        "webDetails": "Vivienne will be reviewing the developments needed to patient appeals and this project will be shaped by findings.",
        "studioDetails": "Vivienne will be reviewing the developments needed to patient appeals and this project will be shaped by findings.",
        "generalNotes": "Q3",
        "deptName": "Register Development"
    },
    {
        "activity": "Volunteer training resources",
        "deliveryDate": "Q2",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": "email to support training delivery",
        "webDetails": "hosting of training resources",
        "studioDetails": "we currently have slide decks to delver training but would ike to standardise & simplify",
        "generalNotes": "Q2",
        "deptName": "Register Development"
    },
    {
        "activity": "Localised Volunteer campaigns",
        "deliveryDate": "Q2",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Email",
            "Web",
            "Studio"
        ],
        "status": "Tentative",
        "emailDetails": "Email to suport support volunteer campaigns",
        "webDetails": "host of volunteer campain resources",
        "studioDetails": "minimal but the campaign will likely be localised and targetted",
        "generalNotes": "Q2",
        "deptName": "Register Development"
    },
    {
        "activity": "Event Resources",
        "deliveryDate": "Q1",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Signage for events to fit in crates and support registration get people to follow us on social media",
        "generalNotes": "Q1",
        "deptName": "Register Development"
    },
    {
        "activity": "Canva templates for easily adaptable posters and campaign resource",
        "deliveryDate": "Q2",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "Q2",
        "deptName": "Register Development"
    },
    {
        "activity": "support with an annual plan of campaigns to corporates",
        "deliveryDate": "Q3/4",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": "one pager, poster, social media graphic, along with ideas about recruitment options",
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "Q3/4",
        "deptName": "Register Development"
    },
    {
        "activity": "Letterbox Lifesavers launch kit so we can promote on socials and link to eg BCAM",
        "deliveryDate": "q2",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "q2",
        "deptName": "Register Development"
    },
    {
        "activity": "30+ webpage update",
        "deliveryDate": "Q1",
        "workType": "New",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": "The page exists but needs an overhaul as it is outdated",
        "studioDetails": null,
        "generalNotes": "Q1",
        "deptName": "Register Development"
    },
    {
        "activity": "Ux Findings implementation",
        "deliveryDate": "Q1",
        "workType": "New",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": "The UX project began in Mid Jan 2026 so findings will not be with us until near endof March. The idea is that we will meet to discuss fndings and implementations/feasibility of next steps",
        "studioDetails": "The UX project began in Mid Jan 2026 so findings will not be with us until near endof March. The idea is that we will meet to discuss fndings and implementations/feasibility of next steps",
        "generalNotes": "Q1",
        "deptName": "Register Development"
    },
    {
        "activity": "Swabchasing insert iterations",
        "deliveryDate": "Q1-Q4",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Dependant on results of current swabchase flyer test, idea would be to",
        "generalNotes": "Q1-Q4",
        "deptName": "Register Development"
    },
    {
        "activity": "Online Partnerships webpage",
        "deliveryDate": "Q1/Q2",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "Q1/Q2",
        "deptName": "Register Development"
    },
    {
        "activity": "Campaign webpage headers & copy",
        "deliveryDate": "Q1-Q4",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": "Specific header image for acquisiton campaigns, such as valentines, pride, black history month etc",
        "studioDetails": "Design of 3/4 header images for specific webpages and copywriting review",
        "generalNotes": "Q1-Q4",
        "deptName": "Register Development"
    },
    {
        "activity": "Swabchase email review",
        "deliveryDate": "Q1/Q2",
        "workType": "New",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": "Previously agreed work to review current swbchase emails and propose amend",
        "webDetails": null,
        "studioDetails": "Copywriting and potential studio design for email headers, working alongisde email teams support",
        "generalNotes": "Q1/Q2",
        "deptName": "Register Development"
    },
    {
        "activity": "Online Partnerships Digital Pack",
        "deliveryDate": "Q2",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Copy and design support to create almost a case fr support pack, that displays why someone should work with us. A Canva enterprise template pack that could be amended by the team to update or slightly amend",
        "generalNotes": "Q2",
        "deptName": "Register Development"
    },
    {
        "activity": "Digital Youth brand assets - Canva Enterprise",
        "deliveryDate": "Q2",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Some design templates that could be amended for more customised groups or settings",
        "generalNotes": "Q2",
        "deptName": "Register Development"
    },
    {
        "activity": "Storyteller Asset Review",
        "deliveryDate": "Q1/Q2",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Review of current Bynder templates for move to Canva enterprise. CPA's have increased using current templates so we need to refresh out layout and how we provide our storyteller story",
        "generalNotes": "Q1/Q2",
        "deptName": "Register Development"
    },
    {
        "activity": "Expansion of anniversary programme",
        "deliveryDate": "Q2",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": "Looking to increase the scope of our anniversary comms beyond 5th and 10th years, and adding these new emails into the automation.",
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "Q2",
        "deptName": "Register Development"
    },
    {
        "activity": "UYD review",
        "deliveryDate": "Q2",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": "Review all existing UYD offerings and look to update and incorporate donor portal",
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "Q2",
        "deptName": "Register Development"
    },
    {
        "activity": "Careers project emails",
        "deliveryDate": "Q2",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": "Build on the trial careers email to test other career related content",
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "Q2",
        "deptName": "Register Development"
    },
    {
        "activity": "Ongoing support of Register Experience programme",
        "deliveryDate": "Year round",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": "Capacity to be reactive to the needs of our donors, and develop interventions that will improve donor availabillity and support our key organisational aims",
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "Year round",
        "deptName": "Register Development"
    },
    {
        "activity": "Review of existing Reg Exp emails to update content",
        "deliveryDate": "Year round",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": "Capacity to be reactive to the needs of our donors, and develop interventions that will improve donor availabillity and support our key organisational aims",
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "Year round",
        "deptName": "Register Development"
    },
    {
        "activity": "Youngest donors engagement",
        "deliveryDate": "Q1-2",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": "Web page for parents/carers. General overview of key info and signposting to FAQs. Potential cards/leaflets for students to take away at school/college events. Helpful to inform parents. Video and audio content around what to expect",
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "Q1-2",
        "deptName": "Register Development"
    },
    {
        "activity": "Post-Hero Project school leavers email",
        "deliveryDate": "Q2",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Email"
        ],
        "status": "Tentative",
        "emailDetails": "Email design & build in DotDigital. Send to all those recruited through the Hero Project from Sept 25-Jun 26. Potential email journey",
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "Q2",
        "deptName": "Register Development"
    },
    {
        "activity": "School & College Guide review",
        "deliveryDate": "Q1-2",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Copy & design- updates to 'Schools Guide' & 'Colleges Guide'",
        "generalNotes": "Q1-2",
        "deptName": "Register Development"
    },
    {
        "activity": "Hero Project Teacher Toolkit",
        "deliveryDate": "Q1-2",
        "workType": "New",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": "Ameds to current self-delivery page (do not have access to CMS). Minor copy updates which YE will provide & uploading of refreshed documents.",
        "studioDetails": "Copy & design updates to school & college poster, certificates, and teacher leaflet",
        "generalNotes": "Q1-2",
        "deptName": "Register Development"
    },
    {
        "activity": "Digital screen MP4 for schools & colleges",
        "deliveryDate": "Q1-2",
        "workType": "New",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Copy & design support for up to 3 new assets. Existing 'Generic Ditgital Screen' produced for Marrow. This can be adapted",
        "generalNotes": "Q1-2",
        "deptName": "Register Development"
    },
    {
        "activity": "Review & update of Hero Project pages",
        "deliveryDate": "Q1-2",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": "Refresh web pages, content and images",
        "studioDetails": null,
        "generalNotes": "Q1-2",
        "deptName": "Register Development"
    },
    {
        "activity": "Bynder/new platform templates refresh and creation",
        "deliveryDate": "To be decided with the Studio once new platform roll out has been mapped",
        "workType": "BAU",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Brief to be developed with the Studio",
        "generalNotes": "To be decided with the Studio once new platform roll out has been mapped",
        "deptName": "Brand"
    },
    {
        "activity": "Brand led photography - youth content focus",
        "deliveryDate": "Studio to support with planning. Shoot dates to be agreed with Studio upfront so capacity can be managed",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": "Photography gaps/priorities  to be advised on by Web team - contribute to brief",
        "studioDetails": "Art direction / mood boards / on set suppport as req. Timings and duration flexible/TBC. Jess and Jamie to support in development of brief / planning",
        "generalNotes": "Studio to support with planning. Shoot dates to be agreed with Studio upfront so capacity can be managed",
        "deptName": "Brand"
    },
    {
        "activity": "Brand education content development",
        "deliveryDate": "TBC - Anticipate a few times a year",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Brand education content to support brand understanding, but some of this work will align to  'saving lives through stem cells'.   No decisions yet made but for scoping purposes it could be:  A video A poster/one pager  An infographic",
        "generalNotes": "TBC - Anticipate a few times a year",
        "deptName": "Brand"
    },
    {
        "activity": "Brand messaging piece - consolidation of brand narrative and existing messaging to create documents for each audience",
        "deliveryDate": "Once - in April/May",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Brand narrative project to wrap up end of March. Brief to come in April",
        "generalNotes": "Once - in April/May",
        "deptName": "Brand"
    },
    {
        "activity": "Brand guidelines and other document review/updates",
        "deliveryDate": "Q4 25-26 updates to be done in April - delayed from January 26",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Studio to lead the updates - feedback has been  captured already",
        "generalNotes": "Q4 25-26 updates to be done in April - delayed from January 26",
        "deptName": "Brand"
    },
    {
        "activity": "Research brand - copy and potentially visual identity support. Potentially additional website updates",
        "deliveryDate": "Summer 2026 - timings TBC.",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": "New Research messaging is already being applied to the website, but more changes may come",
        "studioDetails": "Potential copy and visual updates to be scoped in Q1 - Studio to be consulted and plenty of notice given",
        "generalNotes": "Summer 2026 - timings TBC.",
        "deptName": "Brand"
    },
    {
        "activity": "High value brand marketing materials",
        "deliveryDate": "Q1",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": "Updates to be made to incorporate new high value brand to the website",
        "studioDetails": "New marketing materials to be created as needed - eg. templates. More info in March.",
        "generalNotes": "Q1",
        "deptName": "Brand"
    },
    {
        "activity": "Partnerships guidelines",
        "deliveryDate": "Q1",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Decisions to be made between brand and Studio about how we approach partnerships. Copy and visual guidelines to be developed/incorporated to main guidelines.",
        "generalNotes": "Q1",
        "deptName": "Brand"
    },
    {
        "activity": "Festive approach",
        "deliveryDate": "Q1 - May",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "Q1 - May",
        "deptName": "Brand"
    },
    {
        "activity": "Youth Campaign",
        "deliveryDate": "Sep/Oct 2026",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": "advice from the email team to achieve objectives including how many emails, what to test in the context of existing email audience insights (both AN and external)",
        "webDetails": "advice from the web team for ideas on how to achieve the objectives, landing pages for the campaign (incorporating previous Youth Campaign learnings) Web team will be doing the build",
        "studioDetails": "Campaign concept development, asset delivery in line with recommended media plan",
        "generalNotes": "Sep/Oct 2026",
        "deptName": "Youth & Supporter"
    },
    {
        "activity": "Supporter Campaign",
        "deliveryDate": "June / July 2026",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": "advice from the email team to achieve objectives including how many emails, what to test in the context of existing email audience insights (both AN and external)",
        "webDetails": "advice from the web team for ideas on how to achieve the objectives, landing pages for the campaign (incorporating previous Youth Campaign learnings) Web team will be doing the build",
        "studioDetails": "Campaign concept development, asset delivery in line with recommended media plan",
        "generalNotes": "June / July 2026",
        "deptName": "Youth & Supporter"
    },
    {
        "activity": "CT&LS B2B Marketing",
        "deliveryDate": "Ongoing",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "Ongoing",
        "deptName": "CT&LS"
    },
    {
        "activity": "Advanced Therapies Conference",
        "deliveryDate": "1 March 2026 and 1 March 2027 (repeat)",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "1 March 2026 and 1 March 2027 (repeat)",
        "deptName": "CT&LS"
    },
    {
        "activity": "CT&LS conference",
        "deliveryDate": "1 May 2026 and 1 May 2027 (repeat)",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "1 May 2026 and 1 May 2027 (repeat)",
        "deptName": "CT&LS"
    },
    {
        "activity": "Annual Report & Financial Statements 2025/26",
        "deliveryDate": "Through May-July 2026",
        "workType": "BAU",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Design branding format per prior year ; update refresh add new content including pictures, narrative, graphs, links and financial statements",
        "generalNotes": "Through May-July 2026",
        "deptName": "Finance"
    },
    {
        "activity": "Annual Report & Financial Statements 2026/27",
        "deliveryDate": "Through May-July 2027",
        "workType": "BAU",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Design branding format per prior year ; update refresh add new content including pictures, narrative, graphs, links and financial statements",
        "generalNotes": "Through May-July 2027",
        "deptName": "Finance"
    },
    {
        "activity": "Pride in London will be on July 4th 2026, we will need",
        "deliveryDate": "June 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": "1.\tYes  2.\tAmends to Pride  Landing Page  3.\tThe web team",
        "studioDetails": "1.\tYes – T-shirt design, placards, leaflets 2.\tYes – assets can be amended form the “Saving lives with Pride” T-shirts, Badges and banner designs from previous years: https://trello.com/c/oyvYeScq",
        "generalNotes": "46174",
        "deptName": "EDI"
    },
    {
        "activity": "Logo and branding support for the Affinity Networks",
        "deliveryDate": "Q1",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "1.\tYes – logo design for the REACH, AND, OUT Affinity Networks and Inclusion Champion Network 2.\tNo",
        "generalNotes": "Q1",
        "deptName": "EDI"
    },
    {
        "activity": "Updating our commitment to dievrsity to inclsuion landing page",
        "deliveryDate": "Q1",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": "1.\tYes  2.\tAmends to the \" Our commitment to Diversity and Inclusion\" Page  3.\tThe web team",
        "studioDetails": null,
        "generalNotes": "Q1",
        "deptName": "EDI"
    },
    {
        "activity": "Pride in London July 2027",
        "deliveryDate": "June 2027",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio",
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": "1.\tYes  2.\tAmends to Pride  Landing Page  3.\tThe web team",
        "studioDetails": "1.\tYes – tbc closer to the time 2.\tYes - from 2026",
        "generalNotes": "46539",
        "deptName": "EDI"
    },
    {
        "activity": "PPA web page updates",
        "deliveryDate": "Reviewing as part of org-wide website refresh",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": "Reviewing which pages to refresh and retire as per website teams' request and timeline",
        "studioDetails": null,
        "generalNotes": "Reviewing as part of org-wide website refresh",
        "deptName": "PPA"
    },
    {
        "activity": "CAR-T Patient Experience Study",
        "deliveryDate": "March 2026",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": "Will need a new section on PPA web page",
        "studioDetails": "Yes - brief already sent in and booked to start in Sept 2025",
        "generalNotes": "March 2026",
        "deptName": "PPA"
    },
    {
        "activity": "Patient pathway refresh",
        "deliveryDate": "August 2026",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": "Update to existing page on PTC pathway",
        "studioDetails": "Yes -  had an initial chat with Studio team for ideas on how to present. Timelines delayed so likely to have first copy for Studio in Nov (we can be flexible so let us know when works best for your capacity)",
        "generalNotes": "August 2026",
        "deptName": "PPA"
    },
    {
        "activity": "Diversity in Clinical Trials results briefing",
        "deliveryDate": "September 2026",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": "Will need a new section on PPA web page",
        "studioDetails": "Yes - copy support for a short summary of a research project which we can host on the web page",
        "generalNotes": "September 2026",
        "deptName": "PPA"
    },
    {
        "activity": "Donor wellbeing consensus",
        "deliveryDate": "July 2026",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": "Will need a new section on PPA web page",
        "studioDetails": "Yes - copy and design support for a brief \"consensus stamenet\" (expect about 5 pages or less)",
        "generalNotes": "July 2026",
        "deptName": "PPA"
    },
    {
        "activity": "Fertility services briefing",
        "deliveryDate": "April 2026",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": "Will need a new section on PPA web page",
        "studioDetails": "Yes - copy and design support for a short briefing (2-3 pages max)",
        "generalNotes": "April 2026",
        "deptName": "PPA"
    },
    {
        "activity": "Parliamentary drop in 2026",
        "deliveryDate": "September 2026",
        "workType": "BAU",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Likely similar to 2025 assets",
        "generalNotes": "September 2026",
        "deptName": "PPA"
    },
    {
        "activity": "Clinical Retreat 2026",
        "deliveryDate": "October 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Likely similar to 2025 assets",
        "generalNotes": "October 2026",
        "deptName": "PPA"
    },
    {
        "activity": "Global equity report",
        "deliveryDate": "Sept 2026?",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "\"State of the Nation\" report - needing copywriting, design and web support. Timelines TBC",
        "generalNotes": "Sept 2026?",
        "deptName": "PPA"
    },
    {
        "activity": "End of life/Death Project",
        "deliveryDate": "Nov 2026?",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": "There may be a separate brief in from patient Services FYI",
        "studioDetails": "Short summary of results and calls to action",
        "generalNotes": "Nov 2026?",
        "deptName": "PPA"
    },
    {
        "activity": "Equity master narrative",
        "deliveryDate": "December 2026",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "December 2026",
        "deptName": "PPA"
    },
    {
        "activity": "Children and Young People report",
        "deliveryDate": "Dec 2026?",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "Dec 2026?",
        "deptName": "PPA"
    },
    {
        "activity": "Patient survey briefing",
        "deliveryDate": "June 2026",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "June 2026",
        "deptName": "PPA"
    },
    {
        "activity": "Scottish Parliament Post-Election Drop in",
        "deliveryDate": "Sept 2026?",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "Sept 2026?",
        "deptName": "PPA"
    },
    {
        "activity": "Workforce summary",
        "deliveryDate": "Jan 2027?",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "Jan 2027?",
        "deptName": "PPA"
    },
    {
        "activity": "Diversity in Clinical Trials results Ph2 report",
        "deliveryDate": "2027",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "2027",
        "deptName": "PPA"
    },
    {
        "activity": "Annual Report 2025/26 - external report produced by Governance and Startegy & Planning. Summarises key progress made towards our strategic aims and foundations over the last FY, as well as challenges faced. Also contains a round up of the orgs finances.",
        "deliveryDate": "Final designed version completed June/July 2026. Signed off by Board of Trustees in July. Report launch roughly Aug/Sept 2026.  Final designed version of Impact Report completed September 2026.",
        "workType": "BAU",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Web",
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": "Replace the 24/25 Impact Report webpage - the new webpage will be the same layout with updated text, video from Henny and images.",
        "studioDetails": "We require support from both copy and design. The design will be similar to the 24/25 Annual Report.  Within the Annual Report, there is a strategic/impact report (first section). As well as a designed Annual Report, we also require a separate 'Impact Report' (i.e. one that doesn't contain the financials/ legal/ govenance content).",
        "generalNotes": "Final designed version completed June/July 2026. Signed off by Board of Trustees in July. Report launch roughly Aug/Sept 2026.  Final designed version of Impact Report completed September 2026.",
        "deptName": "Strategy & Planning"
    },
    {
        "activity": "IDRC 2027 project",
        "deliveryDate": "It's an ongoing project, with marketing assets needed from now until just after the conference (summer 2027)",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": "Updated web pages throughout the time period, covering the conference and our learnings.",
        "studioDetails": null,
        "generalNotes": "It's an ongoing project, with marketing assets needed from now until just after the conference (summer 2027)",
        "deptName": "Strategy & Planning"
    },
    {
        "activity": "Anthony Nolan's new organisational strategy - our org strategy will come to an end March 2028, so in the coming FY we will be starting to think about our next strategy. We will require Marketing support end of 2027 - early 2028 to support with launch, design a PDF version of the strategy, a webpage, as well as any relevent internal assets.",
        "deliveryDate": "Final designed version completed around Nov 2027. To be completed and signed off by the Board of Trustees latest January 2028. Launch of the next strategy will be April 2028.",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Confirmed",
        "emailDetails": "TBC - potentailly an external email shared to supporters announcing new strategy. Email would be drafted by us, we would require support from copy and to design the email.",
        "webDetails": "Update the current organisational stratgey webpage. Will need to update any mention of our current strategy/aims etc. from any other webpages.",
        "studioDetails": "We require support from both copy and design. To produce a PDF version on the stratgey that will sit on our webpage. Also support to update/ design relevent assets.",
        "generalNotes": "Final designed version completed around Nov 2027. To be completed and signed off by the Board of Trustees latest January 2028. Launch of the next strategy will be April 2028.",
        "deptName": "Strategy & Planning"
    },
    {
        "activity": "Employer Brand - office branding",
        "deliveryDate": "Q1 - April/May",
        "workType": "BAU",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "We are using an agency to create the assets etc and so this will be feedback from Studio",
        "generalNotes": "Q1 - April/May",
        "deptName": "People Team"
    },
    {
        "activity": "Employer brand - career site",
        "deliveryDate": "Q1 - April",
        "workType": "BAU",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "We are using an agency to create the assets etc and so this will be feedback from Studio",
        "generalNotes": "Q1 - April",
        "deptName": "People Team"
    },
    {
        "activity": "Employer Brand - general",
        "deliveryDate": "Q1into Q2",
        "workType": "BAU",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "We are using an agency to create the assets etc and so this will be feedback from Studio",
        "generalNotes": "Q1into Q2",
        "deptName": "People Team"
    },
    {
        "activity": "Potentially recognisiton cards",
        "deliveryDate": "Q2",
        "workType": "BAU",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "We want to consider a stronger approach to recognition with cards to celebrate milestones and thank yous and would require some design support",
        "generalNotes": "Q2",
        "deptName": "People Team"
    },
    {
        "activity": "Adoptee quarterly newsletter (Clinical)",
        "deliveryDate": "Q1 and Q4",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Email"
        ],
        "status": "Confirmed",
        "emailDetails": "Marketing Executive to build the email and work with Email team on scheduling, proofing etc",
        "webDetails": null,
        "studioDetails": null,
        "generalNotes": "Q1 and Q4",
        "deptName": "Patient Services"
    },
    {
        "activity": "TC newsletter welcome journey",
        "deliveryDate": "Q2",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email"
        ],
        "status": "Tentative",
        "emailDetails": "When a HCP signs up the the TC newsletter they automatically fall into the audience who receive the monthly newsletter. We'd like to steward this audience into the regular comms and create a welcome journey for them. I suggest a series of 3 emails delivered across the first month which coveres the basics of AN, how we can support them and the HCP offering. Then once that journey is complete, they can recieve the monthly emails. The Marketing Executive can build the emails but support from the email and data team would be great to setup the automated process.",
        "webDetails": null,
        "studioDetails": "Email header / supporting images for the email content would be great. Plus potential copywrighting support and proofing to ensure these welcome emails are rich in high value content.",
        "generalNotes": "Q2",
        "deptName": "Patient Services"
    },
    {
        "activity": "Family Camp (Patient Involvement)",
        "deliveryDate": "Q2 - July 2026",
        "workType": "BAU",
        "scope": "Update/Refresh",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "T-shirt design update",
        "generalNotes": "Q2 - July 2026",
        "deptName": "Patient Services"
    },
    {
        "activity": "Pre-hab webinars (Clinical)",
        "deliveryDate": "Q2 - July 2026",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": "We'd require an email journey consisting of automated submission email, reminders and thank you emails. Would need the email team to build the emails",
        "webDetails": "Would require a new webpage - same design as the CAR-T HCP webinars page",
        "studioDetails": "Studio to create the assets - poster, digital flyer and leaderboards for NHS intranet ads Also require copywriting support",
        "generalNotes": "Q2 - July 2026",
        "deptName": "Patient Services"
    },
    {
        "activity": "Transplant pathway webinars (Clinical)",
        "deliveryDate": "Q3 - Nov 2026",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Email",
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": "We'd require an email journey consisting of automated submission email, reminders and thank you emails. Would need the email team to build the emails",
        "webDetails": "Would require a new webpage - same design as the CAR-T HCP webinars page",
        "studioDetails": "Studio to create the assets - poster, digital flyer and leaderboards for NHS intranet ads Also require copywriting support",
        "generalNotes": "Q3 - Nov 2026",
        "deptName": "Patient Services"
    },
    {
        "activity": "SCT elearning module (Clinical)",
        "deliveryDate": "Q4 - Jan 2027",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio",
            "Web"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": "Would require a new webpage - same design as CAR-T elearning module",
        "studioDetails": "Studio to create the assets - poster, digital flyer and leaderboards for NHS intranet ads Also require copywriting support",
        "generalNotes": "Q4 - Jan 2027",
        "deptName": "Patient Services"
    },
    {
        "activity": "SEQoL thank you cards (Patient Research)",
        "deliveryDate": "Q2 - July 2026",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Confirmed",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Studio to create the card",
        "generalNotes": "Q2 - July 2026",
        "deptName": "Patient Services"
    },
    {
        "activity": "Associate PI Scheme roadshow presentation slide (Patient Research)",
        "deliveryDate": "Q1",
        "workType": "New",
        "scope": "New",
        "functionsRequired": [
            "Studio"
        ],
        "status": "Tentative",
        "emailDetails": null,
        "webDetails": null,
        "studioDetails": "Studio to create slide",
        "generalNotes": "Q1",
        "deptName": "Patient Services"
    }
];
async function seedDatabase() {
    const existingDepts = await __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["departments"]);
    if (existingDepts.length > 0) {
        console.log("Database already seeded, skipping...");
        return;
    }
    console.log("Seeding database...");
    const createdDepts = await __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].insert(__TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["departments"]).values(DEPARTMENTS).returning();
    const deptMap = new Map(createdDepts.map((d)=>[
            d.name,
            d.id
        ]));
    let count = 0;
    for (const sub of SEED_SUBMISSIONS){
        const departmentId = deptMap.get(sub.deptName);
        if (!departmentId) {
            console.log("Skipping - no department found for:", sub.deptName);
            continue;
        }
        await __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].insert(__TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["submissions"]).values({
            departmentId,
            activity: sub.activity,
            deliveryDate: sub.deliveryDate,
            workType: sub.workType,
            scope: sub.scope,
            functionsRequired: sub.functionsRequired,
            status: sub.status,
            emailDetails: sub.emailDetails,
            webDetails: sub.webDetails,
            studioDetails: sub.studioDetails,
            generalNotes: sub.generalNotes,
            submittedBy: null
        });
        count++;
    }
    console.log(`Seeded ${createdDepts.length} departments and ${count} submissions`);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/server/setup.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "ensureInitialized",
    ()=>ensureInitialized
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$seed$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/server/seed.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$seed$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$server$2f$seed$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
let initialized = false;
let initPromise = null;
async function ensureInitialized() {
    if (initialized) return;
    if (!initPromise) {
        initPromise = (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$seed$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["seedDatabase"])().then(()=>{
            initialized = true;
        });
    }
    return initPromise;
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/app/api/submissions/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$storage$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/server/storage.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/shared/schema.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$setup$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/server/setup.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$storage$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$setup$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$server$2f$storage$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$setup$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
async function GET() {
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$setup$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ensureInitialized"])();
    const subs = await __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$storage$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["storage"].getSubmissions();
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(subs);
}
async function POST(req) {
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$setup$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ensureInitialized"])();
    const body = await req.json();
    const parsed = __TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["insertSubmissionSchema"].safeParse(body);
    if (!parsed.success) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            message: parsed.error.message
        }, {
            status: 400
        });
    }
    const { startDate, endDate } = parsed.data;
    if (startDate && endDate && endDate < startDate) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            message: "End date must be on or after start date"
        }, {
            status: 400
        });
    }
    const sub = await __TURBOPACK__imported__module__$5b$project$5d2f$server$2f$storage$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["storage"].createSubmission(parsed.data);
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(sub, {
        status: 201
    });
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1lkh-r7._.js.map