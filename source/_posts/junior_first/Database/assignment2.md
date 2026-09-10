---
title: "Database: SQL 作業二"
date: "2025-10-25T07:15:06.000Z"
updated: "2025-10-25T07:15:06.000Z"
categories:
  - junior_first
  - Database
permalink: junior-first/database/assignment2/
source_file: junior_first/Database/assignment2.md
---

3.9

a. 

~~~sql
SELECT ID, person_name, city FROM employee 
WHERE ID IN (SELECT ID FROM works WHERE company_name = 'First Bank Corporation');
~~~



b. 

~~~sql
SELECT ID, person_name, city FROM employee
INNER JOIN works ON employee.ID = works.ID
WHERE (works.company_name = 'First Bank Corporation' AND works.salary > 10000);
~~~



c.

~~~sql
SELECT ID FROM employee 
WHERE ID NOT IN (
  SELECT ID FROM works WHERE company_name = 'First Bank Corporation'
);
~~~



d.

~~~sql
SELECT ID FROM works
WHERE salary > (
  SELECT MAX(salary)
  FROM works 
  WHERE company_name = 'Small Bank Corporation'
);
~~~



e.

~~~sql
SELECT 
    T1.company_name
FROM 
    company AS T1
WHERE 
    NOT EXISTS (
        -- 找出 SBC 所在的城市 X
        SELECT *
        FROM company AS T_SBC
        WHERE T_SBC.company_name = 'Small Bank Corporation'
        
        -- 檢查 T1 是否不在城市 X 中
        AND NOT EXISTS (
            SELECT *
            FROM company AS T_C
            WHERE T_C.company_name = T1.company_name
            AND T_C.city = T_SBC.city 
        )
    );
~~~



f.

~~~sql
SELECT 
    company_name
FROM 
    works
GROUP BY 
    company_name
HAVING # 過濾分組後的結果
    COUNT(ID) >= ALL (
        SELECT 
            COUNT(ID)
        FROM 
            works
        GROUP BY 
            company_name
    );
~~~



g.

~~~sql
SELECT 
        company_name 
FROM 
        company
GROUP BY 
        company_name
HAVING 
        AVG(salary) > (
        SELECT 
            AVG(salary) 
        FROM 
            works 
        WHERE company_name = 'First Bank Corporation'
)
~~~



3.18

~~~sql
CREATE TABLE employee(
        ID varchar(10) NOT NULL,
      person_name varchar(20) NOT NULL,
      street varchar(30),
      city varchar(10),
      
      PRIMARY KEY (ID)
);

CREATE TABLE works(
        ID varchar(10) NOT NULL,
      company_name varchar(20) NOT NULL,
      salary NUMERIC(10, 2),
  
      PRIMARY KEY (ID, company_name),
      FOREIGN KEY (ID) REFERENCES employee(ID) ON DELETE CASCADE,
      FOREIGN KEY (company) REFERENCES company(company_name) ON DELETE RESTRICT
);

CREATE TABLE company(
        company_name varchar(20) NOT NULL,
      city varchar(20) NOT NULL,
  
      PRIMARY KEY(company_name)
);

CREATE TABLE manages(
        ID varchar(10) NOT NULL,
      manager_id varchar(10),
  
      PRIMARY KEY(ID),
      FOREIGN KEY (ID) REFERENCES employee(ID) ON DELETE CASCADE,
      FOREIGN KEY (manager_id) REFERENCES employee(ID) ON DELETE SET NULL

);
~~~



