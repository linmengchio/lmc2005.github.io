---
title: "OS: 操作系統作業"
date: "2025-11-11T02:28:15.000Z"
updated: "2025-11-11T02:28:15.000Z"
categories:
  - junior_first
  - OS
permalink: junior-first/os/assignment/
source_file: junior_first/OS/assignment.md
---

## 小、老和尚問題

小和尚進程：獲桶。水井打水。倒水入缸。還桶。

老和尚進程：獲桶。缸中取水。還桶。



semaphores：

- mutex1: 控制水井
- mutex2: 控制水缸
- count：水桶數量
- empty：缸中可倒的水量
- full：缸中水量



小和尚：拿桶->控制水井并打水->檢查缸中是否能倒水->控制水缸并倒水->返還水桶

老和尚：拿桶->檢查缸中是否有水可拿->控制水缸并拿水->返還水桶



~~~C
mutex1 = 1;
mutex2 = 1;
count = 3;
empty = 10;
full = 0;

void younger(){
   wait(empty);
   wait(count);
   
   wait(mutex1);
   //get water
   signal(mutex1);
   
   wait(mutex2);
   // put water
   signal(mutex2);
   
   signal(full);
   signal(count);
}

void older(){
   wait(full);
   wait(count);
   
   wait(mutex2);
   // get water
   signal(mutex2);
   
   signal(empty);
   signal(count)；
   
}
~~~





## 多類型讀-寫

- A、B、C三類并發讀寫DATA，A讀時B、C都不可訪問DATA（但可多个A并行讀）
- B與A一樣
- C寫數據時不允許其他C用戶也寫，也不允許A或B讀



semaphores：

- mutexA: 互斥訪問readersA
- mutexB: 互斥訪問readersB
- wrt：讀寫互斥及A、B互斥

variable：

- readersA：A讀者个數
- readersB：B讀者个數



~~~C
void ReadersA(){
   wait(mutexA);

   readersA++;
   
   if (readersA == 1){
      wait(wrt);
   }
   signal(mutexA);
   // read data
   
   // finished read data
   wait(mutexA);
   readersA--;
   
   if (readersA == 0){
      siganl(wrt);
   }
   siganl(mutexA);
}

void ReadersB(){
   wait(mutexB);

   readersB++;
   
   if (readersB == 1){
      wait(wrt);
   }
   signal(mutexB);
   // read data
   
   // finished read data
   wait(mutexB);
   readersB--;
   
   if (readersB == 0){
      siganl(wrt);
   }
   siganl(mutexB);
}

void Writers(){
   wait(wrt);
   // write data
   siganl(wrt);
}
~~~



## 牙醫門診

- 3位醫生，休息和工作两種狀態。有患者等且有醫生处休息態時，安排該醫生去看診。都在工作態時患者等候。無患者時醫生進入休息態
- 患者到醫院，有號則掛號并到候診室排隊等，無號就離開



semaphores：

- mutex1: 互斥修改Dstate
- mutex2: 互斥修改Pstate和waitingN
- patients_waiting：喚醒醫生
- patient_ready[20]：等待醫生召換

variable：

- Dstate[3]
- Pstate[20]
- waitingN：等待人數
- total_person：總計人數



~~~C
enum{'工作', '休息'} DState[3];
enum{'候診', '就醫'} PState[20];


mutex1 = 1;  // 保護 DState[3] (醫生狀態)
mutex2 = 1;  // 保護 PState[20] (患者狀態) 及相關計數器

patients_waiting = 0;   // 候診室中等待的患者數量 (供醫生等待)
patient_ready[20] = {0, 0, ..., 0}; // 每個患者的私有信號量，等待醫生召喚

waitingN = 0;       // 正在候診的患者數
totalPerson = 0;    // 當天已掛號的患者總數 (最大為 20)

DState[0] = '休息';
DState[1] = '休息';
DState[2] = '休息';

void patient(int my_id) {
    wait(mutex2);

    if (totalPerson < 20) {
        totalPerson++;
        waitingN++;
        PState[my_id] = '候診';
        
        signal(mutex2);

        signal(patients_waiting);
        
        wait(patient_ready[my_id]);

        // (此時已被醫生喚醒)
        // PState[my_id] 在醫生進程中被設為 '就醫'
        
        // ... 接受治療 ...
    } 
    else {
        signal(mutex2);
    }
}


void doctor(int my_doc_id) {
    while (true) {
        wait(patients_waiting); 
        
        wait(mutex2); 
        
        int P_index = find_waiting_patient_id(); 

        waitingN--;
        PState[P_index] = '就醫';
        
        signal(mutex2);
        
        wait(mutex1);
        DState[my_doc_id] = '工作';
        signal(mutex1);
        
        signal(patient_ready[P_index]); 
        
        // ... 進行治療 ...
        
        wait(mutex1);
        DState[my_doc_id] = '休息';
        signal(mutex1);
    }
}
~~~

