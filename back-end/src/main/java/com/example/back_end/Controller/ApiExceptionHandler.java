package com.example.back_end.Controller;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.dao.PessimisticLockingFailureException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ProblemDetail;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.servlet.mvc.method.annotation.ResponseEntityExceptionHandler;

@RestControllerAdvice
public class ApiExceptionHandler extends ResponseEntityExceptionHandler {
    @ExceptionHandler(DataIntegrityViolationException.class)
    public ProblemDetail handleDataConflict() {
        return ProblemDetail.forStatusAndDetail(HttpStatus.CONFLICT,
                "A unique field is already in use or another record still references this record");
    }

    @ExceptionHandler(PessimisticLockingFailureException.class)
    public ProblemDetail handleLockConflict() {
        return ProblemDetail.forStatusAndDetail(HttpStatus.CONFLICT, "Another request is updating this trip. Try again.");
    }
}
