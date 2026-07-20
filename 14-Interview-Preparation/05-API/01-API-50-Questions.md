# API Interview Questions (50)

**Deep theory:** [05-API-Automation](../../05-API-Automation/README.md)

### Q1. HTTP methods GET POST PUT PATCH DELETE?

**Answer cue:** Idempotency safety — GET read safe idempotent

### Q2. Status 200 201 204?

**Answer cue:** OK created no content

### Q3. 4xx vs 5xx?

**Answer cue:** Client error vs server error

### Q4. 401 vs 403?

**Answer cue:** Unauthenticated vs forbidden

### Q5. REST constraints?

**Answer cue:** Stateless, resources, uniform interface

### Q6. JSON schema validation?

**Answer cue:** Required fields types enums

### Q7. Chaining API tests?

**Answer cue:** Create then GET id then DELETE cleanup

### Q8. Auth Bearer token?

**Answer cue:** Authorization header JWT

### Q9. API key query vs header?

**Answer cue:** Header preferred — not logged in URL

### Q10. Rate limiting test?

**Answer cue:** 429 Retry-After header

### Q11. Playwright APIRequestContext?

**Answer cue:** request.get post independent browser

### Q12. Assert response json?

**Answer cue:** expect(body.id).toBeDefined()

### Q13. Contract testing?

**Answer cue:** Pact consumer provider

### Q14. Postman vs code?

**Answer cue:** Exploration vs CI versioned tests

### Q15. Environment baseURL?

**Answer cue:** Separate staging prod configs

### Q16. Multipart upload?

**Answer cue:** form data file field

### Q17. GraphQL vs REST interview?

**Answer cue:** Single endpoint schema vs resources

### Q18. SOAP mention?

**Answer cue:** XML WSDL legacy enterprise

### Q19. Mock vs stub vs fake?

**Answer cue:** Test double terminology

### Q20. Idempotency POST?

**Answer cue:** Not idempotent — duplicate creates twice

### Q21. Pagination API test?

**Answer cue:** page size total next cursor

### Q22. Error body assert?

**Answer cue:** message code fields structured

### Q23. SSL cert errors?

**Answer cue:** ignoreHTTPSErrors config caution

### Q24. OAuth2 flows?

**Answer cue:** Client credentials auth code — QA setup project

### Q25. Refresh token?

**Answer cue:** Renew access without re-login

### Q26. Correlation id header?

**Answer cue:** Trace requests logs

### Q27. Load test vs functional?

**Answer cue:** k6 JMeter vs correctness

### Q28. Swagger OpenAPI?

**Answer cue:** Generate tests from spec

### Q29. Versioning v1 v2?

**Answer cue:** URL or header versioning

### Q30. Backward compatibility?

**Answer cue:** Additive changes deprecate

### Q31. DELETE cleanup pattern?

**Answer cue:** afterEach delete created id

### Q32. Header Content-Type?

**Answer cue:** application/json charset

### Q33. Accept header?

**Answer cue:** Expected response format

### Q34. CORS?

**Answer cue:** Browser cross origin — API tests often bypass

### Q35. Webhook test?

**Answer cue:** Mock receiver assert payload

### Q36. File download API?

**Answer cue:** buffer save compare hash

### Q37. Retry flaky API?

**Answer cue:** Exponential backoff not hide bugs

### Q38. Timeout config?

**Answer cue:** request timeout in Playwright

### Q39. Parallel API tests?

**Answer cue:** Unique data per worker

### Q40. SQL plus API?

**Answer cue:** DB assert after POST UI optional

### Q41. ReqRes practice?

**Answer cue:** Fake REST for learning

### Q42. JSONPlaceholder?

**Answer cue:** Posts comments todos

### Q43. Fake Store API?

**Answer cue:** E-commerce JSON products

### Q44. Negative testing API?

**Answer cue:** Invalid body missing fields

### Q45. Boundary values API?

**Answer cue:** Min max length array empty

### Q46. Security SQL injection API?

**Answer cue:** Send payload assert sanitized

### Q47. PII in logs?

**Answer cue:** Redact in test reports

### Q48. CI API tests?

**Answer cue:** No prod — dedicated test env

### Q49. Report Allure REST?

**Answer cue:** Attach request response

### Q50. Collection runner Newman?

**Answer cue:** Postman CI — compare Playwright request

