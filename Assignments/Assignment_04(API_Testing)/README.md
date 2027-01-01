# API Testing – JSONPlaceholder (Postman and JMeter)

**Author:** Mohsin Ali  **Domain:** Quality Assurance  **Assignment:** No. 4 – API Testing

This project tests the public REST API [JSONPlaceholder](https://jsonplaceholder.typicode.com/) in two ways:

1. **Functional API testing** with Postman (GET, POST, PUT/PATCH and DELETE requests with automated tests).
2. **Basic performance testing** with Apache JMeter (10 users, 5 seconds ramp-up, 5 loops).

## Project structure

```
API-Testing-JSONPlaceholder/
├── postman/
│   ├── JSONPlaceholder_API_Tests.postman_collection.json
│   └── JSONPlaceholder.postman_environment.json
├── jmeter/
│   └── JSONPlaceholder_Load_Test.jmx
├── screenshots/            (reserved for result screenshots)
└── README.md
```

## Tools needed

| Tool | Use |
|------|-----|
| Postman (desktop app) | Run the API tests |
| Apache JMeter 5.x and Java 8 or later | Run the load test |

## Part 1 – Postman API tests

### Collection contents

The collection **JSONPlaceholder API Tests** has 4 folders and 9 requests. The base URL is stored in the variable `{{baseUrl}}` (environment **JSONPlaceholder Environment**).

| Folder | Request | Method and endpoint | Expected status |
|--------|---------|---------------------|-----------------|
| 01 - GET Requests | GET - All Posts | GET /posts | 200 |
| | GET - Single Post (id 1) | GET /posts/1 | 200 |
| | GET - Posts by userId (filter) | GET /posts?userId=1 | 200 |
| | GET - Comments of Post 1 | GET /posts/1/comments | 200 |
| | GET - Non-existent Post (negative test) | GET /posts/9999 | 404 |
| 02 - POST Requests | POST - Create New Post | POST /posts | 201 |
| 03 - PUT and PATCH Requests | PUT - Update Post (id 1) | PUT /posts/1 | 200 |
| | PATCH - Partially Update Post (id 1) | PATCH /posts/1 | 200 |
| 04 - DELETE Requests | DELETE - Delete Post (id 1) | DELETE /posts/1 | 200 |

### Automated tests (Tests tab)

Each request has tests in the collection's **Tests** tab:

- **Status code validation** – for example `pm.response.to.have.status(200)`.
- **Response time validation** – response time is below 2000 ms.
- **Response structure and field validation** – each response is checked for its expected shape and relevant field values, such as post `id`, `userId`, `title` and `body`.

### How to run

1. Open Postman and click **Import**. Select both files from the `postman` folder.
2. In the top right corner choose the environment **JSONPlaceholder Environment**.
3. Right-click the collection and choose **Run collection** (or open it and click **Run**), then click **Run JSONPlaceholder API Tests**.
4. Open the **Test Results** tab of each request to see the passed and failed tests.

## Part 2 – JMeter load test

### Test plan configuration

| Setting | Value |
|---------|-------|
| Test plan | JSONPlaceholder Load Test |
| Thread Group – Threads (users) | 10 |
| Thread Group – Ramp-up period | 5 seconds |
| Thread Group – Loop count | 5 |
| HTTP Request 1 | GET https://jsonplaceholder.typicode.com/posts/1 |
| HTTP Request 2 | GET https://jsonplaceholder.typicode.com/posts |
| Assertions | Response code is 200; response time is under 2000 ms |
| Listeners | View Results Tree, Summary Report |

With these settings the test sends 10 users x 5 loops x 2 requests = **100 requests**.

### How to run

**In the JMeter GUI**

1. Start JMeter (`bin/jmeter.bat` on Windows).
2. Choose **File > Open** and select `jmeter/JSONPlaceholder_Load_Test.jmx`.
3. Click the green **Start** button.
4. Open **View Results Tree** and **Summary Report** to see the results and take screenshots.

### What to analyse

- **Response time:** Average, Min, Max in the Summary Report (milliseconds).
- **Throughput:** requests handled per second.
- **Error rate:** the Error % column in the Summary Report.

## Test results

Save result screenshots in the `screenshots` folder after running the tests.

### Postman

| Item | Result |
|------|--------|
| Requests run | 9 |
| Tests passed | 43 |
| Tests failed | 0 |

### JMeter

| Samples | Average (ms) | Min (ms) | Max (ms) | Error % | Throughput (req/s) |
|---------|--------------|----------|----------|---------|--------------------|
| 100 | 1 | 0 | 42 | 100.00% | 23.1 |

The captured JMeter run had a 100% error rate, so it is not a successful load-test result. The failed samples need to be diagnosed and the test rerun before reporting successful performance results.

## Notes about JSONPlaceholder

- JSONPlaceholder is a **fake API**. POST, PUT, PATCH and DELETE requests return a realistic response (for example status 201 and id 101 for a new post) but the data is **not saved** on the server. Because of this, a later GET request will not show the change.
- A request for a post that does not exist (for example `/posts/9999`) returns status 404 with an empty object `{}`.
- Response times depend on the internet connection, so the time limit in the tests is set to 2000 ms.
