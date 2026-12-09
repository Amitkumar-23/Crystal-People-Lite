-- DEMO DATA: all people and reviews are fictional.
insert into employees (employee_id,name,email,department,designation)
select 'EMP'||lpad(i::text,3,'0'), n,
  case when i=1 then 'employee@crystal.com' else lower(replace(n,' ','.'))||'@crystal.com' end,
  (array['Engineering','Sales','Marketing','Finance','Operations'])[1+(i-1)%5],
  (array['Associate','Senior Associate','Specialist','Team Lead'])[1+(i-1)%4]
from unnest(array['Aarav Sharma','Priya Nair','Rohan Das','Ananya Sen','Vikram Rao','Neha Gupta','Arjun Mehta','Isha Banerjee','Karan Malhotra','Sneha Iyer','Rahul Bose','Meera Pillai','Aditya Joshi','Pooja Reddy','Sameer Khan','Divya Menon','Nikhil Verma','Ritika Ghosh','Manish Kulkarni','Tanvi Shah']) with ordinality as t(n,i);
-- Three past months for everyone; current month only for EMP001–EMP010.
insert into reviews (employee_id,manager_name,review_month,output_quality,attendance,teamwork,comment)
select e.id,'Demo Manager',(date_trunc('month',now()) - make_interval(months=>m))::date, q, a, t,
  '[Demo] '||(array['Output often needed rework','Delivery was inconsistent','Met the agreed goals','Delivered strong, reliable work','Exceeded the agreed goals'])[q]
  ||'; attendance was '||(array['poor','irregular','acceptable','good','excellent'])[a]
  ||' and collaboration was '||(array['poor','limited','satisfactory','helpful','outstanding'])[t]||'.'
from employees e cross join generate_series(0,3) m
cross join lateral (select substr(employee_id,4)::int n) x
cross join lateral (select 2+(n+(3-m)/2)%4 q, 3+(n*2+m)%3 a, 2+(n*3+(3-m))%4 t) s
where m > 0 or n <= 10;
