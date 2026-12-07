function layDivCon(divGoc, dsStt) {
    let ketQua = divGoc;
    for (const stt of dsStt) {
        ketQua = ketQua.children[stt];
    }
    return ketQua;
}

function layDanhSachSach() {
    let sach = {};
    sach["nxb"] = "Waka";
    let divLayout = document.getElementById("__layout");
    let divBase = layDivCon(divLayout, [0, 0, 0, 0, 0, 0, 0]);
    let divHead = divBase.children[2];
    sach["ten"] = divHead.children[1].textContent.replace("Sách -", "").trim();
    sach["anh"] = layDivCon(divHead, [0, 0, 1]).src;
    sach["nhan:Giá bìa:so:hien"] = layDivCon(divHead, [0, 1, 0, 1, 0, 0]).textContent.trim();
    let divDetail = layDivCon(divBase, [7, 1]);
    for (const muc of divDetail.children) {
        if (muc.childNodes.length == 2) {
            const ten = muc.childNodes[0].textContent.trim();
            const giaTri = muc.childNodes[1].textContent.trim();
            if (ten === "Tác giả:") {
                sach["tac_gia"] = giaTri;
            }
            if (ten === "Nhà xuất bản:") {
                sach["nxb"] = giaTri.replaceAll("NXB", "").trim() + ";" + sach["nxb"];
            }
            if (ten.includes("ISBN") && giaTri !== "") {
                sach["isbn"] = giaTri;
            }
        } else if (muc.children.length > 2) {
            for (const muc1 of muc.children) {
                const dong = muc1.textContent.trim();
                const haiCham = dong.indexOf(":");
                if (haiCham >= 0) {
                    const ten = dong.substring(0, haiCham).trim().toUpperCase();
                    const giaTri = dong.substring(haiCham + 1).trim();
                    if (ten === "Số trang") {
                        sach["nhan:Số trang:so"] = giaTri;
                    }
                    if (ten === "ISBN" && sach["isbn"] === undefined) {
                        sach["isbn"] = giaTri;
                    }
                }
            }
        }
    }
    let ketQua = [sach];
    return ketQua;
}
