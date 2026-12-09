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

// day is one thing to count down to.
type day struct {
	ID   int       `json:"id"`
	Name string    `json:"name"`
	Date time.Time `json:"date"`
}

// app is the state the window shows, in signals.
type app struct {
	days *ui.Signal[[]day]
	name *ui.Signal[string]
	date *ui.Signal[time.Time]
	next int
	path string           // where the days are saved, "" keeps them in memory
	now  func() time.Time // today, which tests fix
}

func newApp(days []day, path string, now func() time.Time) *app {
	a := &app{
		days: ui.NewSignalFunc(days, func(x, y []day) bool { return slices.Equal(x, y) }),
		name: ui.NewSignal(""),
		date: ui.NewSignal(midnight(now())),
		path: path,
		now:  now,
	}
	for _, d := range days {
		a.next = max(a.next, d.ID)
	}
	return a
}

func midnight(t time.Time) time.Time {
	return time.Date(t.Year(), t.Month(), t.Day(), 0, 0, 0, 0, t.Location())
}

// left says how far d is from today.
func left(today, d time.Time) string {
	n := int(midnight(d).Sub(midnight(today)).Hours()+12) / 24
	if midnight(d).Before(midnight(today)) {
		n = -(int(midnight(today).Sub(midnight(d)).Hours()+12) / 24)
	}
	switch {
	case n == 0:
		return "Today"
	case n == 1:
		return "1 day left"
	case n == -1:
		return "1 day ago"
	case n > 0:
		return fmt.Sprintf("%d days left", n)
	}
	return fmt.Sprintf("%d days ago", -n)
}

// add adds the day typed in the form, and keeps the list by date.
func (a *app) add() {
	name := strings.TrimSpace(a.name.Peek())
	if name == "" {
		return
	}
	a.next++
	days := append(slices.Clone(a.days.Peek()), day{ID: a.next, Name: name, Date: midnight(a.date.Peek())})
	slices.SortStableFunc(days, func(x, y day) int { return x.Date.Compare(y.Date) })
	a.days.Set(days)
	a.name.Set("")
	a.save()
}

func (a *app) remove(id int) {
	a.days.Set(slices.DeleteFunc(slices.Clone(a.days.Peek()), func(d day) bool { return d.ID == id }))
	a.save()
}

func (a *app) save() {
	if a.path == "" {
		return
	}
	data, err := json.MarshalIndent(a.days.Peek(), "", "  ")
	if err == nil {
		err = os.WriteFile(a.path, data, 0o600)
	}
	if err != nil {
		log.Print(err)
	}
}

func load(path string) []day {
	var days []day
	if data, err := os.ReadFile(path); err == nil {
		if err := json.Unmarshal(data, &days); err != nil {
			log.Print(err)
		}
	}
	return days
}

var (
	page  = s.Of(s.Width(s.Fill), s.Height(s.Fill), s.Gap(16), s.Padding(24))
	title = s.Of(s.FontSize(26), s.FontWeight(s.Bold))
	muted = s.Of(s.FontSize(13), s.TextColor(s.Palette.TextMuted))
	card  = s.Of(s.Direction(s.Horizontal), s.Align(s.Center), s.Gap(12), s.Padding(12, 14), s.Radius(10), s.Background(s.Palette.Surface))
)

// view makes the window's interface. It runs once, as the window opens.
func (a *app) view() {
	ui.Column().Style(page).Children(func() {
		ui.Text("Days Until").Style(title)
		ui.Row().Style(s.Gap(8), s.Align(s.End)).Children(func() {
			ui.TextInput(a.name).Placeholder("e.g. Hand in the report").OnSubmit(a.add).Label("What").Style(s.Grow(1))
			ui.DateInput(a.date).Label("Date")
			ui.PrimaryButton("Add").OnClick(a.add)
		})
		ui.Show(func() bool { return len(a.days.Get()) == 0 }, func() {
			ui.Text("Nothing yet. Write a thing, pick a day, click Add.").Style(muted)
		})
		ui.ScrollView().Style(s.Grow(1), s.Gap(8)).Children(func() {
			ui.For(a.days, func(d day) int { return d.ID }, func(d day) {
				ui.Row().Style(card).Children(func() {
					ui.Column().Style(s.Grow(1), s.Gap(2)).Children(func() {
						ui.Text(d.Name).Style(s.FontWeight(s.Medium))
						ui.Text(d.Date.Format("2006-01-02")).Style(muted)
					})
					ui.Text(left(a.now(), d.Date)).Style(s.FontSize(18), s.FontWeight(s.Bold))
					ui.Button("Delete").Label("Delete " + d.Name).OnClick(func() { a.remove(d.ID) })
				})
			})
		})
	})
}

func main() {
	var path string
	if dir, err := mygo.App.Path(mygo.PathUserData); err == nil {
		path = filepath.Join(dir, "days.json")
	}
	a := newApp(load(path), path, time.Now)
	mygo.App.WhenReady(func() {
		mygo.NewWindow(mygo.WindowOptions{
			Title:     "Days Until",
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
