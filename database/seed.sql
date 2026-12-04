INSERT INTO porsche_models(slug,name,series,drivetrain,powertrain,engine,horsepower,torque,zero_sixty,top_speed,cd,braking_60_0,suspension,base_price,year,description) VALUES
('911-gt2-rs','911 GT2 RS','911','RWD','ICE','3.8L TWIN-TURBO FLAT-6',691,553,2.7,211,0.34,104,'PASM SPORT',293200,2018,'The most powerful road-going 911 of its generation and a Nurburgring record holder.'),
('911-gt3-rs','911 GT3 RS','911','RWD','ICE','4.0L FLAT-6',518,342,3.0,184,0.37,99,'PASM + ACTIVE AERO',241300,2023,'Motorsport-derived 992 with DRS wing and radiator-mounted aero.'),
('911-gt3-touring','911 GT3 Touring','911','RWD','ICE','4.0L FLAT-6',502,346,3.2,197,0.33,100,'PASM SPORT',222000,2022,'Naturally aspirated 9000 rpm GT3 with a fixed, subtle rear spoiler.'),
('911-turbo-s','911 Turbo S','911','AWD','ICE','3.8L TWIN-TURBO FLAT-6',640,590,2.2,201,0.33,102,'PASM',230400,2021,'Everyday supercar with active aero and launch-control acceleration.'),
('911-carrera-gts','911 Carrera GTS','911','RWD','ICE','3.0L TWIN-TURBO FLAT-6',473,420,3.0,192,0.29,104,'PASM SPORT',154000,2022,'Blacked-out trim and sharper chassis tuning on the Carrera.'),
('911-targa-4-gts','911 Targa 4 GTS','911','AWD','ICE','3.0L TWIN-TURBO FLAT-6',473,420,3.2,190,0.31,105,'PASM SPORT',166000,2022,'Open-air Targa with the iconic roll hoop and GTS performance.'),
('911-dakar','911 Dakar','911','AWD','ICE','3.0L TWIN-TURBO FLAT-6',473,420,3.3,149,0.32,108,'PASM RALLY (+2.4 IN LIFT)',223000,2023,'Off-road 911 with rally-spec lift, tires and Rallye mode.'),
('718-cayman-gt4-rs','718 Cayman GT4 RS','718','RWD','ICE','4.0L FLAT-6',493,331,3.2,196,0.34,100,'PASM SPORT',143050,2022,'Mid-engine track weapon with the 911 GT3 engine.'),
('718-spyder-rs','718 Spyder RS','718','RWD','ICE','4.0L FLAT-6',493,331,3.2,191,0.35,100,'PASM SPORT',165000,2023,'Open-top mid-engine roadster with a 9000 rpm flat-six.'),
('718-cayman-gts-40','718 Cayman GTS 4.0','718','RWD','ICE','4.0L FLAT-6',394,309,4.0,182,0.33,105,'PASM SPORT',85000,2020,'Naturally aspirated six-cylinder returns to the Cayman.'),
('taycan-turbo-gt','Taycan Turbo GT (Weissach)','Taycan','AWD','Electric','DUAL ELECTRIC MOTORS',1015,988,2.1,190,0.22,100,'ACTIVE RIDE',230000,2024,'Weissach Package track-focused electric Porsche with fixed rear wing.'),
('taycan-turbo-s','Taycan Turbo S','Taycan','AWD','Electric','DUAL ELECTRIC MOTORS',750,774,2.4,161,0.22,103,'ADAPTIVE AIR (PASM)',207000,2023,'Two-speed rear transmission and 800V architecture.'),
('taycan-cross-turismo','Taycan Cross Turismo','Taycan','AWD','Electric','DUAL ELECTRIC MOTORS',750,774,2.7,155,0.25,105,'ADAPTIVE AIR + OFF-ROAD',116000,2023,'Raised wagon-style Taycan with gravel mode.'),
('panamera-turbo-e-hybrid','Panamera Turbo E-Hybrid','Panamera','AWD','Hybrid','4.0L TWIN-TURBO V8 PHEV',670,685,3.1,195,0.29,105,'ACTIVE RIDE',197000,2024,'Flagship plug-in hybrid sport sedan with active suspension.'),
('panamera-gts','Panamera GTS','Panamera','AWD','ICE','4.0L TWIN-TURBO V8',493,487,3.8,190,0.29,108,'ACTIVE RIDE',142000,2025,'Sport-tuned V8 Panamera with GTS chassis.'),
('cayenne-turbo-gt','Cayenne Turbo GT','Cayenne','AWD','ICE','4.0L TWIN-TURBO V8',631,626,3.1,186,0.35,108,'PASM + PDCC SPORT',200000,2022,'Nurburgring-record SUV with GT-tuned chassis.'),
('cayenne-gts-coupe','Cayenne GTS Coupe','Cayenne','AWD','ICE','4.0L TWIN-TURBO V8',493,465,4.4,168,0.33,112,'ADAPTIVE AIR + PDCC',130000,2025,'Sloping-roof sport SUV with GTS tuning.'),
('macan-turbo-electric','Macan Turbo Electric','Macan','AWD','Electric','DUAL ELECTRIC MOTORS',630,833,3.1,162,0.25,110,'ADAPTIVE AIR (PASM)',106000,2024,'First all-electric Macan on the 800V PPE platform.'),
('macan-gts','Macan GTS','Macan','AWD','Electric','DUAL ELECTRIC MOTORS',509,632,3.9,159,0.25,112,'ADAPTIVE AIR (PASM)',96000,2025,'Sport-tuned electric Macan.'),
('918-spyder','918 Spyder','Legends','AWD','Hybrid','4.6L V8 PLUG-IN HYBRID',887,944,2.1,214,0.34,98,'PASM + REAR STEER',845000,2015,'Limited hybrid hypercar, 918 units built.'),
('carrera-gt','Carrera GT','Legends','RWD','ICE','5.7L V10',603,435,3.5,205,0.39,100,'PUSHROD INBOARD',448000,2004,'Carbon-monocoque V10 supercar with a manual gearbox.'),
('959','959','Legends','AWD','ICE','2.85L TWIN-TURBO FLAT-6',444,369,3.6,197,0.31,105,'ADJUSTABLE HEIGHT',225000,1987,'Pioneering technological showcase with variable AWD.')
ON CONFLICT (slug) DO NOTHING;
UPDATE porsche_models m SET nurburgring_time=v.t,weight_kg=v.w FROM (VALUES
('911-gt2-rs','6:47.300',1470),('911-gt3-rs','6:49.328',1450),('911-gt3-touring','6:59.927',1435),('911-turbo-s','7:17.000',1640),('911-carrera-gts','7:30.000',1530),('911-targa-4-gts','7:38.000',1650),('911-dakar','7:58.000',1605),
('718-cayman-gt4-rs','7:04.511',1415),('718-spyder-rs','7:09.000',1410),('718-cayman-gts-40','7:28.000',1420),('taycan-turbo-gt','7:07.550',2290),('taycan-turbo-s','7:42.340',2295),('taycan-cross-turismo','7:55.000',2320),
('panamera-turbo-e-hybrid','7:24.000',2350),('panamera-gts','7:38.000',2050),('cayenne-turbo-gt','7:38.925',2220),('cayenne-gts-coupe','7:55.000',2100),('macan-turbo-electric','8:00.000',2405),('macan-gts','8:15.000',2345),
('918-spyder','6:57.000',1675),('carrera-gt','7:28.000',1380),('959','8:20.000',1450)) AS v(slug,t,w) WHERE m.slug=v.slug;
