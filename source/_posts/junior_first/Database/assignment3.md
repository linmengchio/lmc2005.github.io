---
title: "Database: SQL 作業三"
date: "2025-11-09T09:41:44.000Z"
updated: "2025-11-09T09:41:44.000Z"
categories:
  - junior_first
  - Database
permalink: junior-first/database/assignment3/
source_file: junior_first/Database/assignment3.md
---

3-10

a.

~~~sql
UPDATE employee SET city = 'Newtown'
WHERE ID = '12345'
~~~



b.

~~~sql
UPDATE employee SET
salary = 
    CASE
        WHEN salary * 1.10 > 10000 THEN salary *1.03
        ELSE salary * 1.10
    END
WHERE
    company_name = 'First Bank Corporation'
    
    AND ID IN(
        SELECT manager_id
        FROM manages
    );
~~~



3-23

~~~sql
SELECT
    dept_name
FROM
    instructor
GROUP BY
    dept_name
HAVING
    SUM(salary) >= (
        SELECT
            AVG(total_salary)
        FROM
            (
                SELECT
                    SUM(salary) AS total_salary
                FROM
                    instructor
                GROUP BY
                    dept_name
            ) AS DepartmentTotals
    );
~~~



4-3

a.

~~~sql
(
    SELECT *
    FROM student
    NATURAL JOIN takes
)
UNION ALL
(
    SELECT T1.*, NULL, NULL
    FROM student AS T1
    WHERE NOT EXISTS (
        SELECT *
        FROM takes AS T2
        WHERE T1.ID = T2.ID
    )
);
~~~



b.

~~~sql
(
    SELECT *
    FROM student
    NATURAL JOIN takes
)
UNION ALL
(
    SELECT T1.*, NULL, NULL
    FROM student AS T1
    WHERE NOT EXISTS (
        SELECT *
        FROM takes AS T2
        WHERE T1.ID = T2.ID
    )
)
UNION ALL
(
    SELECT NULL, NULL, T2.* 
    FROM takes AS T2
    WHERE NOT EXISTS (
        SELECT *
        FROM student AS T1
        WHERE T1.ID = T2.ID
    )
);
~~~



4-9

manager表中的manager_ID 是一个自引用外键，指向自身的employee_ID主键，并带有 ON DELETE CASCADE约束。这意味着当一个员工 E 的记录从manager表中被删除时，系统将查找所有将 E 作为其经理的下属员工记录。由于级联删除的设定，这些下属员工的记录也将被自动删除。此过程是递归的，因此删除一个员工 E 的记录会导致 E及其所有层级的下属（整个组织子树）的记录都被自动删除



4-15

~~~sql
SELECT *
FROM section INNER JOIN classroom
USING (building, room_number);
~~~



4-20

~~~sql
CREATE VIEW tot_credits (year, num_credits) AS
    SELECT
        T.year,
        SUM(C.credits)
    FROM
        takes AS T
        INNER JOIN course AS C ON T.course_id = C.course_id
    GROUP BY
        T.year;
~~~





