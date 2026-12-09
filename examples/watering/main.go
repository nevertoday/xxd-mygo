package main

import (
	"encoding/json"
	"fmt"
	"log"
	"os"
	"path/filepath"
	"slices"
	"strings"
	"time"

	"github.com/egoist/mygo"
	s "github.com/egoist/mygo/style"
	"github.com/egoist/mygo/ui"
)

// plant is one pot and how often it wants water.
type plant struct {
	ID    int       `json:"id"`
	Name  string    `json:"name"`
	Every int       `json:"every"` // days between waterings
	Last  time.Time `json:"last"`  // the day it was last watered
}

type app struct {
	plants *ui.Signal[[]plant]
	name   *ui.Signal[string]
	every  *ui.Signal[float64]
	next   int
	path   string           // where the plants are saved, "" keeps them in memory
	now    func() time.Time // today, which tests fix
}

func newApp(plants []plant, path string, now func() time.Time) *app {
	a := &app{
		plants: ui.NewSignalFunc(plants, func(x, y []plant) bool { return slices.Equal(x, y) }),
		name:   ui.NewSignal(""),
		every:  ui.NewSignal(7.0),
		path:   path,
		now:    now,
	}
	for _, p := range plants {
		a.next = max(a.next, p.ID)
	}
	a.sort(plants)
	return a
}

func midnight(t time.Time) time.Time {
	return time.Date(t.Year(), t.Month(), t.Day(), 0, 0, 0, 0, t.Location())
}

// due is how many days until p wants water: 0 today, negative when late.
func due(today time.Time, p plant) int {
	next := midnight(p.Last).AddDate(0, 0, p.Every)
	return int(next.Sub(midnight(today)).Round(24*time.Hour).Hours()) / 24
}

func status(n int) string {
	switch {
	case n == 0:
		return "今天该浇"
	case n > 0:
		return fmt.Sprintf("还有 %d 天", n)
	}
	return fmt.Sprintf("晚了 %d 天", -n)
}

// sort puts the pots that want water first.
func (a *app) sort(plants []plant) {
	today := a.now()
	slices.SortStableFunc(plants, func(x, y plant) int { return due(today, x) - due(today, y) })
}

func (a *app) set(plants []plant) {
	a.sort(plants)
	a.plants.Set(plants)
	a.save()
}

func (a *app) add() {
	name := strings.TrimSpace(a.name.Peek())
	if name == "" {
		return
	}
	a.next++
	a.set(append(slices.Clone(a.plants.Peek()), plant{ID: a.next, Name: name, Every: int(a.every.Peek()), Last: midnight(a.now())}))
	a.name.Set("")
}

// water marks a pot as watered today.
func (a *app) water(id int) {
	plants := slices.Clone(a.plants.Peek())
	for i := range plants {
		if plants[i].ID == id {
			plants[i].Last = midnight(a.now())
		}
	}
	a.set(plants)
}

func (a *app) save() {
	if a.path == "" {
		return
	}
	data, err := json.MarshalIndent(a.plants.Peek(), "", "  ")
	if err == nil {
		err = os.WriteFile(a.path, data, 0o600)
	}
	if err != nil {
		log.Print(err)
	}
}

func load(path string) []plant {
	var plants []plant
	if data, err := os.ReadFile(path); err == nil {
		if err := json.Unmarshal(data, &plants); err != nil {
			log.Print(err)
		}
	}
	return plants
}

var (
	page  = s.Of(s.Width(s.Fill), s.Height(s.Fill), s.Gap(16), s.Padding(24))
	title = s.Of(s.FontSize(26), s.FontWeight(s.Bold))
	muted = s.Of(s.FontSize(13), s.TextColor(s.Palette.TextMuted))
	card  = s.Of(s.Direction(s.Horizontal), s.Align(s.Center), s.Gap(12), s.Padding(12, 14), s.Radius(10), s.Background(s.Palette.Surface))
)

func (a *app) view() {
	ui.Column().Style(page).Children(func() {
		ui.Text("浇水表").Style(title)
		ui.Row().Style(s.Gap(8), s.Align(s.End)).Children(func() {
			ui.TextInput(a.name).Placeholder("比如：绿萝").OnSubmit(a.add).Label("哪盆花").Style(s.Grow(1))
			ui.NumberInput(a.every, 1, 60, 1).Label("隔几天浇")
			ui.PrimaryButton("添加").OnClick(a.add)
		})
		ui.Show(func() bool { return len(a.plants.Get()) == 0 }, func() {
			ui.Text("还没有花。写上名字，选隔几天浇一次，点「添加」。").Style(muted)
		})
		ui.ScrollView().Style(s.Grow(1), s.Gap(8)).Children(func() {
			ui.For(a.plants, func(p plant) int { return p.ID }, func(p plant) {
				n := due(a.now(), p)
				ui.Row().Style(card).Children(func() {
					ui.Column().Style(s.Grow(1), s.Gap(2)).Children(func() {
						ui.Text(p.Name).Style(s.FontWeight(s.Medium))
						ui.Text(fmt.Sprintf("每 %d 天浇一次", p.Every)).Style(muted)
					})
					if n <= 0 {
						ui.Text(status(n)).Style(s.FontSize(18), s.FontWeight(s.Bold), s.TextColor(s.Palette.Accent))
					} else {
						ui.Text(status(n)).Style(s.FontSize(18), s.FontWeight(s.Bold))
					}
					ui.Button("浇了").Label("浇了 " + p.Name).OnClick(func() { a.water(p.ID) })
				})
			})
		})
	})
}

func main() {
	var path string
	if dir, err := mygo.App.Path(mygo.PathUserData); err == nil {
		path = filepath.Join(dir, "plants.json")
	}
	a := newApp(load(path), path, time.Now)
	mygo.App.WhenReady(func() {
		mygo.NewWindow(mygo.WindowOptions{
			Title:     "浇水表",
			Width:     480,
			Height:    520,
			MinWidth:  360,
			MinHeight: 320,
			StateKey:  "main",
			Content:   ui.View(a.view),
		})
	})
	if err := mygo.App.Run(); err != nil {
		log.Fatal(err)
	}
}
