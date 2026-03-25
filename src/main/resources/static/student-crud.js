const host = "https://milkteaa-default-rtdb.asia-southeast1.firebasedatabase.app";

const $api = {
    get student() {
        return {
            id: $("#id").val(),
            name: $("#name").val(),
            mark: $("#mark").val(),
            gender: $("#male").prop("checked")
        };
    },
    set student(e) {
        $("#id").val(e.id);
        $("#name").val(e.name);
        $("#mark").val(e.mark);
        $("#male").prop("checked", e.gender);
        $("#female").prop("checked", !e.gender);
    },
    fillToTable() {
        axios.get(`${host}/students.json`).then(resp => {
            $("tbody").empty();
            Object.keys(resp.data).forEach(key => {
                var e = resp.data[key];
                var tr = `<tr>
          <td>${e.id}</td>
          <td>${e.name}</td>
          <td>${e.mark}</td>
          <td>${e.gender ? 'Male' : 'Female'}</td>
          <td>
            <a href="#" onclick="$api.edit('${key}')">Edit</a>
            <a href="#" onclick="$api.delete('${key}')">Delete</a>
          </td>
        </tr>`;
                $("tbody").append(tr);
            });
        }).catch(() => alert("Lỗi tải danh sách sinh viên!"));
    },
    edit(key) {
        this.key = key.trim();
        axios.get(`${host}/students/${key}.json`).then(resp => {
            this.student = resp.data;
        }).catch(() => alert("Lỗi tải sinh viên!"));
    },
    create() {
        axios.post(`${host}/students.json`, this.student).then(() => {
            this.fillToTable();
            this.reset();
        }).catch(() => alert("Lỗi thêm sinh viên mới!"));
    },
    update() {
        axios.put(`${host}/students/${this.key}.json`, this.student).then(() => {
            this.fillToTable();
        }).catch(() => alert("Lỗi cập nhật sinh viên!"));
    },
    delete(key) {
        axios.delete(`${host}/students/${key || this.key}.json`).then(() => {
            this.fillToTable();
            this.reset();
        }).catch(() => alert("Lỗi xóa sinh viên!"));
    },
    reset() {
        this.student = {};
    }
};

$api.fillToTable();