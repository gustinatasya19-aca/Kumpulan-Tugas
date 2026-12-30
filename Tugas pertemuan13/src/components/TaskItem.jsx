
import React, { memo } from "react";

function TaskItem({ task, onToggle }) {

    return (
        <div className={`task-item ${task.selesai ? "selesai" : ""}`}>

            <div className="task-info">
                <h3>{task.judul}</h3>

                <span>
                    {task.selesai
                        ? "Sudah selesai"
                        : "Belum selesai"}
                </span>
            </div>

            <button
                className={task.selesai ? "btn-batal" : "btn-selesai"}
                onClick={() => onToggle(task.id)}
            >
                {task.selesai
                    ? "Batalkan"
                    : "Tandai Selesai"}
            </button>

        </div>
    );
}

export default memo(TaskItem);
