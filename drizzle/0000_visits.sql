CREATE TABLE page_visits (view_id TEXT PRIMARY KEY, browser_id TEXT);
--> statement-breakpoint
CREATE INDEX visits_by_browser ON page_visits(browser_id);
