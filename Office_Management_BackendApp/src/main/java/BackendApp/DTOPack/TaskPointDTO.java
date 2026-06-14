package BackendApp.DTOPack;

public class TaskPointDTO {

    private Long id;

    private String pointTitle;

    private Boolean completed;

    private String remark;

    private Long taskId;

    public TaskPointDTO() {
    }

    public TaskPointDTO(
            Long id,
            String pointTitle,
            Boolean completed,
            String remark,
            Long taskId
    ) {
        this.id = id;
        this.pointTitle = pointTitle;
        this.completed = completed;
        this.remark = remark;
        this.taskId = taskId;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getPointTitle() {
        return pointTitle;
    }

    public void setPointTitle(String pointTitle) {
        this.pointTitle = pointTitle;
    }

    public Boolean getCompleted() {
        return completed;
    }

    public void setCompleted(Boolean completed) {
        this.completed = completed;
    }

    public String getRemark() {
        return remark;
    }

    public void setRemark(String remark) {
        this.remark = remark;
    }

    public Long getTaskId() {
        return taskId;
    }

    public void setTaskId(Long taskId) {
        this.taskId = taskId;
    }
}