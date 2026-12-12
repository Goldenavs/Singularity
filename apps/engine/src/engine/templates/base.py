from typing import Any, Protocol

from pydantic import BaseModel, Field


class GeneratedInstance(BaseModel):
    """Single deterministic problem instance produced from a template and seed (SRS 6.1)."""

    template_key: str
    seed: int
    params: dict[str, Any]
    prompt_md: str
    choices: list[str] = Field(min_length=4, max_length=4)
    answer_normalized: str
    answer_hash: str
    unit: str
    solution_md: str
    caltech_steps: dict[str, list[str]] = Field(default_factory=dict)


class ProblemTemplate(Protocol):
    template_key: str
    subject_code: str

    def generate(self, seed: int) -> GeneratedInstance: ...
