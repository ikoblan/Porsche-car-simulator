CREATE TABLE IF NOT EXISTS porsche_models(
 id SERIAL PRIMARY KEY,slug TEXT UNIQUE NOT NULL,name TEXT NOT NULL,series TEXT NOT NULL,
 drivetrain TEXT NOT NULL,powertrain TEXT NOT NULL,engine TEXT NOT NULL,horsepower INT,torque INT,
 zero_sixty NUMERIC(3,1),top_speed INT,cd NUMERIC(3,2),braking_60_0 INT,suspension TEXT,
 base_price INT,year INT,description TEXT);
CREATE TABLE IF NOT EXISTS saved_builds(
 id SERIAL PRIMARY KEY,model_slug TEXT NOT NULL REFERENCES porsche_models(slug) ON DELETE CASCADE,
 name TEXT DEFAULT 'My Porsche',paint TEXT NOT NULL,wheel TEXT NOT NULL,created_at TIMESTAMPTZ DEFAULT now());
ALTER TABLE porsche_models ADD COLUMN IF NOT EXISTS engine_ru TEXT;
ALTER TABLE porsche_models ADD COLUMN IF NOT EXISTS suspension_ru TEXT;
ALTER TABLE porsche_models ADD COLUMN IF NOT EXISTS description_ru TEXT;
ALTER TABLE porsche_models ADD COLUMN IF NOT EXISTS torque_nm INT;
ALTER TABLE porsche_models ADD COLUMN IF NOT EXISTS top_speed_kmh INT;
ALTER TABLE porsche_models ADD COLUMN IF NOT EXISTS zero_hundred NUMERIC(3,1);
ALTER TABLE porsche_models ADD COLUMN IF NOT EXISTS braking_100_0_m NUMERIC(4,1);
ALTER TABLE porsche_models ADD COLUMN IF NOT EXISTS nurburgring_time TEXT;
ALTER TABLE porsche_models ADD COLUMN IF NOT EXISTS weight_kg INT;
