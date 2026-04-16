import { describe, expect, test } from "vitest";
import { useCounter } from "./useCounter";
import { renderHook } from "@testing-library/react";
import { act } from "@testing-library/react";

const {result} =renderHook(() => useCounter(10));
describe("useCounter", () => {

    test('should initialice with 10', () => {
        const { result } = renderHook(() => useCounter(10));
        expect(result.current.counter).toBe(10);
    });
    test('should initialice with 20', () => {
        const intialValue = 20;

        const { result } = renderHook(() => useCounter(intialValue));
        expect(result.current.counter).toBe(intialValue);
    });
    test('should increment using handleAdd method', () => {
        const { result } = renderHook(() => useCounter(10));
        result.current.handleAdd()

        act(() => {
            result.current.handleAdd()
        })
        expect(result.current.counter).toBe(11);
    });

    test('should decrement using handleSub method', () => {
        const { result } = renderHook(() => useCounter(10));
        result.current.handleSub()

        act(() => {
            result.current.handleSub()
        })
        expect(result.current.counter).toBe(9);
    });
    test('should reset using handleReset method', () => {
        const { result } = renderHook(() => useCounter(10));
        result.current.handleReset()

        act(() => {
            result.current.handleAdd()
            result.current.handleReset()
        })
        expect(result.current.counter).toBe(10);
    });
})