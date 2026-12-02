from flask import Flask, abort, render_template
from data import PROJECTS, CERTIFICATES

app = Flask(__name__)

@app.get("/")
def home():
    return render_template("index.html", projects=PROJECTS, certificates=CERTIFICATES)



@app.get("/projects/<int:project_id>")
def project_detail(project_id):
    project = next((p for p in PROJECTS if p["id"] == project_id), None)
    if not project:
        abort(404)
    return render_template("project_detail.html", project=project)

if __name__ == "__main__":
    app.run(debug=True)