## GET and POST Requests

| GET | POST |
| --- | --- |
| Used to fetch/retrieve data (or requests) | Used to send/submit data (for create/write/update) |
| Data sent in query strings (limited, string data, and visible in the URL) | Data sent via request body (any type of data; not exposed in the URL) |

## Handling POST requests

- Set up a request route to handle the request and send a response
- Parse POST request data

    ```js
    app.use(express.urlencoded({ extended: true }));
    app.use(express.json());
    ```
