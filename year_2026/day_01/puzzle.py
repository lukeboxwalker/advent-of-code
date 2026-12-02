from typing import Dict

from aoc.api import *


def read_input(filename: str) -> list:
    return FileStream(filename).list()

def counts_dict(values: list) -> dict[int, int]:
    counts: dict[int, int] = {}
    for n in values:
        counts[int(n)] = counts.get(int(n), 0) + 1
    return counts

def part_1(values: list) -> int:
    return prod([i[0] for i in sorted(counts_dict(values).items(), key=lambda x: x[1], reverse=True)[:3]])


def part_2(values: list) -> int:
    return prod([i[0] for i in sorted(counts_dict(values).items(), key=lambda x: x[1])[:3]])


if __name__ == '__main__':
    assert part_1(read_input("test_input.txt")) == 186276
    assert part_2(read_input("test_input.txt")) == 193050

    print("Part 1:", format_solution(lambda: part_1(read_input("input.txt"))))
    print("Part 2:", format_solution(lambda: part_2(read_input("input.txt"))))
