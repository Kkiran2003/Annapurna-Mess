function selectPlan(name, price) {
    let start = new Date();
    let end = new Date();
    end.setDate(start.getDate() + 29); // 30 days including today

    document.getElementById("result").innerText =
        "Plan: " + name +
        "\nPrice: ₹" + price.toLocaleString("en-IN") +
        "\nStart Date: " + start.toLocaleDateString("en-IN") +
        "\nEnd Date: " + end.toLocaleDateString("en-IN");
}