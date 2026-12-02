from aoc.api import *

graph = {
    ('r', 'o'): 1,
    ('r', 'y'): 2,
    ('r', 'g'): 3,
    ('r', 'b'): 4,
    ('r', 'v'): 5,
    ('r', 'r'): 6,

    ('o', 'y'): 1,
    ('o', 'g'): 2,
    ('o', 'b'): 3,
    ('o', 'v'): 4,
    ('o', 'r'): 5,
    ('o', 'o'): 6,

    ('y', 'g'): 1,
    ('y', 'b'): 2,
    ('y', 'v'): 3,
    ('y', 'r'): 4,
    ('y', 'o'): 5,
    ('y', 'y'): 6,

    ('g', 'b'): 1,
    ('g', 'v'): 2,
    ('g', 'r'): 3,
    ('g', 'o'): 4,
    ('g', 'y'): 5,
    ('g', 'g'): 6,

    ('b', 'v'): 1,
    ('b', 'r'): 2,
    ('b', 'o'): 3,
    ('b', 'y'): 4,
    ('b', 'g'): 5,
    ('b', 'b'): 6,

    ('v', 'r'): 1,
    ('v', 'o'): 2,
    ('v', 'y'): 3,
    ('v', 'g'): 4,
    ('v', 'b'): 5,
    ('v', 'v'): 6,
}

def read_input(filename: str) -> list:
    return FileStream(filename).map(MapStream(String.split(""))).list()[0]


def part_1(values: list) -> int:
    result = 0
    current = 'r'
    for i, node in enumerate(values):
        key = (current, node)
        current = node
        result += graph[key]
    return result


def part_2(values: list) -> int:
    result = part_1(sorted(values, key=lambda x: graph['r', x], reverse=True))
    return result


if __name__ == '__main__':
    assert part_1(read_input("test_input.txt")) == 21
    assert part_2(read_input("test_input.txt")) == 33

    print("Part 1:", format_solution(lambda: part_1(read_input("input.txt"))))
    print("Part 2:", format_solution(lambda: part_2(read_input("input.txt"))))
