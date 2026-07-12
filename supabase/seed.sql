-- S2 Automotive — demo seed data
insert into public.services (slug, name, short_description, description, price_from, price_to, turnaround, urgency, category, sort_order) values
('oil-change','Oil Change','Fresh oil & filter to keep your engine protected.','Full oil and filter change using manufacturer-grade oil matched to your vehicle. Includes fluid top-up and visual health check.',39.99,79.99,'Same day','same-day','maintenance',1),
('brakes','Brake & Pad Changes','Discs, pads and fluid — stop safely, every time.','Front or rear pads and discs supplied and fitted with quality parts. Includes brake fluid check and road test.',89.00,299.00,'Same day','same-day','repair',2),
('full-service','Full Service','Comprehensive multi-point service & health report.','Oil & filter change, air filter, spark/glow plug check, brakes, suspension, tyres, fluids and a full written health report.',149.00,249.00,'1 day','next-day','maintenance',3),
('diagnostics','Diagnostics','Top-of-the-range computer scanner diagnosis.','Dealer-level diagnostic scan to pinpoint warning lights, misfires, electrical gremlins and performance issues. Plain-English report before any work.',45.00,45.00,'Same day','same-day','diagnostics',4),
('suspension','Suspension Work','Shocks, springs, bushes & alignment.','From knocks and clunks to full suspension overhauls — shocks, springs, drop links, bushes and wishbones supplied and fitted.',79.00,450.00,'1-3 days','1-3 days','repair',5),
('general-repairs','General Repairs & Maintenance','From clutches to cambelts — all makes & models.','Whatever the fault, we repair all makes and models: clutches, cambelts, water pumps, exhausts, batteries and more. 3-month warranty on all work.',49.00,999.00,'Varies','1-3 days','repair',6);

insert into public.testimonials (customer_name, rating, body, service, approved) values
('Dan W. — Halesowen', 5, 'Brakes done same day at half the dealer quote. They showed me the worn pads before replacing anything. Proper honest garage.', 'Brake & Pad Changes', true),
('Sarah K. — Quinton', 5, 'Engine light on and two other garages guessing. S2 plugged in the scanner, found the fault in 20 minutes and fixed it next day.', 'Diagnostics', true),
('Mo A. — Birmingham', 5, 'Full service plus MOT prep on my Golf. Great communication, photos of everything they found, fair price. Will be back.', 'Full Service', true),
('Lucy H. — Oldbury', 5, 'Clunking suspension sorted properly — new drop links and alignment. Car drives like new. 3-month warranty gave me real peace of mind.', 'Suspension Work', true),
('James T. — Cradley Heath', 4, 'Bought a car from them too — straight talking, no pressure, and they serviced it before handover.', 'Car Sales', true);

insert into public.gallery_items (title, category, image_url, before_url, after_url, sort_order) values
('Main workshop bay','workshop','/images/gallery/workshop-1.jpg',null,null,1),
('Diagnostic station','equipment','/images/gallery/equipment-1.jpg',null,null,2),
('Two-post lift','equipment','/images/gallery/equipment-2.jpg',null,null,3),
('Brake disc replacement','before_after','/images/gallery/brakes-after.jpg','/images/gallery/brakes-before.jpg','/images/gallery/brakes-after.jpg',4),
('Suspension rebuild','before_after','/images/gallery/susp-after.jpg','/images/gallery/susp-before.jpg','/images/gallery/susp-after.jpg',5),
('The S2 team','team','/images/gallery/team-1.jpg',null,null,6);

insert into public.blog_posts (slug, title, excerpt, body, category) values
('winter-car-checklist','Winter Car Checklist: 8 Things to Sort Before the Cold Hits','Batteries, tyres, coolant and more — get winter-ready in an afternoon.','Cold weather is the toughest test your car faces all year...','Seasonal Advice'),
('why-is-my-car-knocking','Why Is My Car Knocking Over Bumps?','That clunk is usually one of four suspension parts. Here is how we diagnose it.','A knock or clunk over speed bumps is one of the most common issues we see...','Suspension Care'),
('how-often-oil-change','How Often Should You Really Change Your Oil?','Forget the myths — here is what your engine actually needs.','Oil change intervals cause endless debate...','Maintenance Tips'),
('used-car-buying-guide','Used Car Buying Guide: What We Check Before We Sell','The 30-point inspection every S2 sales car goes through.','Buying used does not have to be a gamble...','Car Buying');

-- Demo bookings (unassigned to auth users; admin dashboard shows these)
insert into public.bookings (reference, customer_name, customer_email, customer_phone, vehicle_reg, vehicle_summary, service_name, booking_date, booking_slot, status, estimated_price, notes) values
('S2-240001','Dan Whitehouse','dan@example.com','07700 900001','BD63 KLM','Ford Focus 1.6 Petrol 2013','Brake & Pad Changes', current_date, '09:00','repair_underway',189.00,'Grinding from front right'),
('S2-240002','Sarah Khan','sarah@example.com','07700 900002','YT19 XWZ','VW Golf 2.0 TDI 2019','Diagnostics', current_date, '11:00','inspection_complete',45.00,'Engine management light'),
('S2-240003','Mo Ali','mo@example.com','07700 900003','KV68 PLE','BMW 320d 2018','Full Service', current_date + 1, '09:30','confirmed',199.00,null),
('S2-240004','Lucy Harper','lucy@example.com','07700 900004','WR15 TFG','Vauxhall Corsa 1.4 2015','Suspension Work', current_date + 2, '14:00','pending',260.00,'Knocking over bumps');

insert into public.booking_status_history (booking_id, status, note)
select id, 'checked_in', 'Vehicle checked in at reception' from public.bookings where reference = 'S2-240001';
insert into public.booking_status_history (booking_id, status, note)
select id, 'inspection_complete', 'Front pads at 2mm, discs lipped — replacement approved' from public.bookings where reference = 'S2-240001';
insert into public.booking_status_history (booking_id, status, note)
select id, 'repair_underway', 'Parts arrived, fitting now' from public.bookings where reference = 'S2-240001';
