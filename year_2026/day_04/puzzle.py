from aoc.api import *


def read_input(filename: str) -> list:
    return FileStream(filename).list()

def matches(shortest: list, sequence: str):
    for sub_str in [list(sequence[i:i + len(shortest)]) for i in range(0, len(sequence), len(shortest))]:
        for i in range(len(sub_str)):
            if shortest[i] == sub_str[i]:
                continue
            if shortest[i] != "?" and sub_str[i] != "?":
                return False
            if shortest[i] == "?" and sub_str[i] != "?":
                shortest[i] = sub_str[i]
    return True

def part_1(values: list) -> int:
    result = 0
    for sequence in values:
        for shift in range(1, len(sequence) + 1):
            shortest = list(sequence[:shift])
            if matches(shortest, sequence):
                result += shift
                break
    return result


def part_2(values: list) -> int:
    return part_1(["".join(values)])


if __name__ == '__main__':
    assert part_1(read_input("test_input.txt")) == 31
    assert part_2(read_input("test_input.txt")) == 16

    print("Part 1:", format_solution(lambda: part_1(read_input("input.txt"))))
    print("Part 2:", format_solution(lambda: part_2(read_input("input.txt"))))
